// ScoreWise payment & email server (Render).
// Handles Paystack webhooks, weekly auto-debit renewals and expiry reminder emails.
//
// IMPORTANT: this writes into the SAME tables the admin dashboard already uses
// (public.plans / public.payments / public.subscriptions / public.profiles), not a new
// "users" table or a new "payment_logs" table. That keeps the existing admin revenue and
// subscriber reports correct, because they read from these same tables.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json({
  verify: (req, res, buf) => { req.rawBody = buf.toString(); }
}));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

const PLAN_CODE = 'weekly'; // the ₦500 / 7-day plan already seeded in public.plans
const DAY_MS = 24 * 60 * 60 * 1000;
const TWENTY_FOUR_HOURS_MS = DAY_MS;
const PAYSTACK_BASE_URL = 'https://api.paystack.co';

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function formatWATDate(isoString) {
  return new Date(isoString).toLocaleString('en-NG', {
    timeZone: 'Africa/Lagos',
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

// Sends an HTML transactional email via the Resend REST API.
// If RESEND_API_KEY (or a sending domain) is not configured yet, this quietly does nothing
// rather than failing the request — payments and access unlocks must never depend on email
// sending working. Turn emails on later just by adding the Render environment variables.
async function sendEmail({ to, subject, html }) {
  if (!to || !process.env.RESEND_API_KEY) return;
  try {
    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.EMAIL_FROM || 'ScoreWise <onboarding@resend.dev>',
        to: [to],
        subject,
        html
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
  } catch (err) {
    console.error(`Email send failed to ${to}:`, err.response ? err.response.data : err.message);
  }
}

function buildEmailHtml({ title, studentName, bodyHtml, ctaText, ctaUrl }) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 18px 22px; border-bottom: 4px solid #16a34a;">
        <strong style="font-size: 18px;">ScoreWise CBT Portal</strong>
      </div>
      <div style="padding: 22px; color: #1e293b; line-height: 1.55; font-size: 14px;">
        <h2 style="margin-top: 0; color: #0f172a; font-size: 18px;">${title}</h2>
        <p>Hi ${studentName || 'Student'},</p>
        ${bodyHtml}
        <div style="margin: 22px 0; text-align: center;">
          <a href="${ctaUrl}" style="background: #16a34a; color: #ffffff; text-decoration: none; padding: 12px 22px; border-radius: 8px; font-weight: bold; display: inline-block;">
            ${ctaText}
          </a>
        </div>
        <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">
          Need help? Reply to this email or visit your ScoreWise Profile page anytime.
        </p>
      </div>
    </div>
  `;
}

// profiles has no email column on purpose (see supabase/schema.sql) — the email only lives on
// auth.users, so it is read through the admin API with the service role key.
// Sends a free WhatsApp message to the site owner via CallMeBot (https://www.callmebot.com) —
// a small free personal-use service, not an official WhatsApp product. If the two env vars below
// are not set, this quietly does nothing, exactly like sendEmail() does when Resend isn't configured.
// CallMeBot has no uptime guarantee, so this is a convenience alert, not a replacement for checking
// Render's logs and the admin dashboard's Security page yourself.
async function sendWhatsAppAlert(text) {
  if (!process.env.ALERT_WHATSAPP_PHONE || !process.env.ALERT_WHATSAPP_APIKEY) return;
  try {
    await axios.get('https://api.callmebot.com/whatsapp.php', {
      params: {
        phone: process.env.ALERT_WHATSAPP_PHONE,
        apikey: process.env.ALERT_WHATSAPP_APIKEY,
        text: String(text).slice(0, 1000)
      }
    });
  } catch (err) {
    console.error('WhatsApp alert failed:', err.message);
  }
}

async function getUserEmail(userId) {
  try {
    const { data, error } = await supabase.auth.admin.getUserById(userId);
    if (error) return null;
    return data && data.user ? data.user.email : null;
  } catch (e) {
    return null;
  }
}

async function getPlan(code) {
  const { data } = await supabase.from('plans').select('*').eq('code', code).eq('active', true).single();
  return data || null;
}

// Mirrors the "extend from the current expiry, otherwise from now" rule already used by
// admin_grant_subscription() in supabase/admin_upgrade.sql, so access never resets early.
async function currentActiveExpiry(userId) {
  const { data } = await supabase
    .from('subscriptions')
    .select('expires_at')
    .eq('user_id', userId)
    .eq('status', 'active')
    .gt('expires_at', new Date().toISOString())
    .order('expires_at', { ascending: false })
    .limit(1);
  return data && data[0] ? new Date(data[0].expires_at).getTime() : 0;
}

async function grantDays(userId, days, paymentId, note) {
  const base = Math.max(Date.now(), await currentActiveExpiry(userId));
  const expiresAtISO = new Date(base + days * DAY_MS).toISOString();
  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: userId,
      plan_code: PLAN_CODE,
      status: 'active',
      starts_at: new Date().toISOString(),
      expires_at: expiresAtISO,
      payment_id: paymentId || null,
      note: note || null
    })
    .select('id, expires_at')
    .single();
  if (error) throw error;
  return data;
}

// Rewards a referral exactly once: only on the referred user's first-ever successful payment,
// never for someone who used their own code. Both people get an extra 7 days on top of
// whatever the payment itself already granted.
async function maybeRewardReferral({ userId, referralCodeFromCheckout }) {
  try {
    const { data: me } = await supabase.from('profiles').select('referred_by').eq('id', userId).single();
    let referrerId = me ? me.referred_by : null;

    if (!referrerId && referralCodeFromCheckout) {
      const code = String(referralCodeFromCheckout).trim().toUpperCase();
      const { data: owner } = await supabase.from('profiles').select('id').eq('referral_code', code).maybeSingle();
      if (owner && owner.id && owner.id !== userId) {
        referrerId = owner.id;
        await supabase.from('profiles').update({ referred_by: referrerId }).eq('id', userId).is('referred_by', null);
      }
    }
    if (!referrerId || referrerId === userId) return;

    // Was there a successful payment for this user before this one? If so, the referral bonus
    // was already handled (or never applied), so do not pay it out twice.
    const { count } = await supabase
      .from('payments')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'success');
    if ((count || 0) > 1) return; // this row itself already counts as 1, so >1 means an earlier one existed

    await grantDays(userId, 7, null, 'Referral bonus');
    await grantDays(referrerId, 7, null, 'Referral bonus');

    const referrerEmail = await getUserEmail(referrerId);
    if (referrerEmail) {
      const { data: referrerProfile } = await supabase.from('profiles').select('full_name').eq('id', referrerId).single();
      await sendEmail({
        to: referrerEmail,
        subject: 'You earned a free week on ScoreWise!',
        html: buildEmailHtml({
          title: 'Referral bonus — +7 days',
          studentName: referrerProfile ? referrerProfile.full_name : '',
          bodyHtml: '<p>A friend just paid for ScoreWise using your referral code, so we added <strong>7 free days</strong> to your Mock Exam access.</p>',
          ctaText: 'Open ScoreWise',
          ctaUrl: `${process.env.PORTAL_URL}/#/exam`
        })
      });
    }
  } catch (err) {
    console.error('Referral reward error:', err.message);
  }
}

app.get('/', (req, res) => res.json({ status: 'ScoreWise Payment & Email Server Active' }));

// Lets the frontend show the live price instead of a hard-coded ₦500, so an admin can change
// public.plans.price_ngn without needing a new backend deploy.
app.get('/api/plan/weekly', async (req, res) => {
  const plan = await getPlan(PLAN_CODE);
  if (!plan) return res.status(404).json({ error: 'plan not found' });
  res.json({ code: plan.code, name: plan.name, price_ngn: plan.price_ngn, days: plan.days });
});

// ============================================================================
// ENDPOINT 1: PAYSTACK WEBHOOK (unlocks the pass, records the payment, sends the receipt)
// ============================================================================
app.post('/api/paystack-webhook', async (req, res) => {
  try {
    const signature = req.headers['x-paystack-signature'];
    const payload = req.rawBody || JSON.stringify(req.body);
    const computedHash = crypto
      .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
      .update(payload)
      .digest('hex');

    if (!signature || signature !== computedHash) {
      sendWhatsAppAlert('⚠️ ScoreWise: a payment webhook call came in with an INVALID signature (possible spoofing attempt). It was rejected automatically, no access or payment was created.');
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    const { event, data } = req.body;
    if (event !== 'charge.success') {
      return res.status(200).json({ received: true, ignored: event });
    }

    const txRef = data.reference;
    const amountPaid = Number(data.amount) / 100; // Paystack reports kobo
    const meta = data.metadata || {};
    const userId = meta.userId;
    const wantsAutoDebit = meta.autoDebit === true || meta.autoDebit === 'true';
    const referralCodeFromCheckout = meta.referralCode;

    const plan = await getPlan(PLAN_CODE);
    if (!userId || !plan || !(amountPaid >= plan.price_ngn)) {
      return res.status(400).json({ error: 'Invalid userId or amount' });
    }

    // Idempotency check — payments.reference is unique, so a repeat webhook for the same
    // transaction is simply reported as already handled.
    const { data: existing } = await supabase.from('payments').select('id').eq('reference', txRef).maybeSingle();
    if (existing) return res.status(200).json({ message: 'Already processed' });

    // A reusable authorization code lets future weekly renewals be charged without the
    // student re-entering their card. Only card payments come back reusable.
    const authorization = data.authorization || {};
    const authCode = authorization.reusable && authorization.authorization_code ? authorization.authorization_code : null;
    const cardLast4 = authorization.last4 || null;
    const autoDebitActive = wantsAutoDebit && Boolean(authCode);

    // 1. Record the payment in the existing public.payments table.
    const { data: payment, error: payErr } = await supabase
      .from('payments')
      .insert({
        user_id: userId,
        provider: 'paystack',
        reference: txRef,
        plan_code: PLAN_CODE,
        amount_ngn: Math.round(amountPaid),
        status: 'success',
        verified: true,
        paid_at: new Date().toISOString()
      })
      .select('id')
      .single();
    if (payErr) throw payErr;

    // 2. Extend (or start) the student's access in the existing public.subscriptions table.
    const sub = await grantDays(userId, plan.days, payment.id, autoDebitActive ? 'Paystack payment (auto-renew on)' : 'Paystack payment');

    // 3. Save the authorization code / auto-debit choice on the student's profile.
    await supabase
      .from('profiles')
      .update({
        auto_debit_enabled: autoDebitActive,
        payment_authorization_code: autoDebitActive ? authCode : null,
        payment_card_last4: autoDebitActive ? cardLast4 : null,
        reminder_sent_for_expiry: null
      })
      .eq('id', userId);

    // 4. Referral bonus, if this checkout carried a code (or the student already has one saved).
    await maybeRewardReferral({ userId, referralCodeFromCheckout });

    // 5. Receipt email (silently skipped until RESEND_API_KEY / EMAIL_FROM are configured).
    const email = await getUserEmail(userId);
    const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', userId).single();
    await sendEmail({
      to: email || (data.customer && data.customer.email),
      subject: `Payment Receipt: Your ScoreWise ${plan.days}-Day Mock Exam Pass is Active!`,
      html: buildEmailHtml({
        title: `Payment Confirmed — ₦${amountPaid.toLocaleString()}`,
        studentName: profile && profile.full_name,
        bodyHtml: `
          <p>Your payment for the <strong>ScoreWise Weekly JAMB Mock Pass</strong> was successful.</p>
          <table style="width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 13px;">
            <tr><td style="padding: 6px; border: 1px solid #cbd5e1;"><strong>Amount Paid</strong></td><td style="padding: 6px; border: 1px solid #cbd5e1;">₦${amountPaid.toLocaleString()}</td></tr>
            <tr><td style="padding: 6px; border: 1px solid #cbd5e1;"><strong>Reference</strong></td><td style="padding: 6px; border: 1px solid #cbd5e1;">${txRef}</td></tr>
            <tr><td style="padding: 6px; border: 1px solid #cbd5e1;"><strong>Valid Until</strong></td><td style="padding: 6px; border: 1px solid #cbd5e1;">${formatWATDate(sub.expires_at)} WAT</td></tr>
            <tr><td style="padding: 6px; border: 1px solid #cbd5e1;"><strong>Weekly Auto-Debit</strong></td><td style="padding: 6px; border: 1px solid #cbd5e1;">${autoDebitActive ? 'Enabled (₦' + plan.price_ngn + '/week)' : 'Off (one-time pass)'}</td></tr>
          </table>
        `,
        ctaText: 'Start Mock Exam Now',
        ctaUrl: `${process.env.PORTAL_URL}/#/exam`
      })
    });

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    sendWhatsAppAlert('🚨 ScoreWise: the Paystack webhook crashed with an error: ' + error.message + '. A payment may not have been recorded — check Render logs now.');
    return res.status(500).json({ error: 'Server error' });
  }
});

// ============================================================================
// ENDPOINT: SECURITY ALERTS (called by a Supabase Database Webhook, see setup guide)
// Fires on every new row in public.security_events. We only alert on the serious ones
// ("restricted" / "blocked") so a normal day of traffic doesn't spam WhatsApp.
// ============================================================================
app.post('/api/security-alert', async (req, res) => {
  if (req.headers['x-security-secret'] !== process.env.SECURITY_ALERT_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const row = req.body && req.body.record;
    if (!row || (row.severity !== 'restricted' && row.severity !== 'blocked')) {
      return res.status(200).json({ ignored: true });
    }
    const who = row.email || row.user_id || 'an unknown visitor';
    await sendWhatsAppAlert(
      (row.severity === 'blocked' ? '🚫' : '⚠️') +
      ' ScoreWise security: ' + who + ' was marked "' + row.severity + '" (' + row.event_type + (row.detail ? ': ' + row.detail : '') + '). Check the admin Security page.'
    );
    return res.status(200).json({ alerted: true });
  } catch (err) {
    console.error('Security alert error:', err.message);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ============================================================================
// ENDPOINT 2: SCHEDULED CRON TASKS (24h expiry reminders + weekly auto-debit renewals)
// Call this every 6 hours from cron-job.org: POST /api/run-cron-tasks, header x-cron-secret.
// ============================================================================
app.post('/api/run-cron-tasks', async (req, res) => {
  if (req.headers['x-cron-secret'] !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'Unauthorized cron trigger' });
  }

  try {
    const now = new Date();
    const nowISO = now.toISOString();
    const in24HoursISO = new Date(now.getTime() + TWENTY_FOUR_HOURS_MS).toISOString();
    const plan = await getPlan(PLAN_CODE);

    // ---- TASK A: 24-hour expiry reminders ----
    // "Expiring soon" = this is the user's latest active subscription row and it ends within 24h.
    const { data: expiringSubs } = await supabase
      .from('subscriptions')
      .select('user_id, expires_at')
      .eq('status', 'active')
      .gt('expires_at', nowISO)
      .lte('expires_at', in24HoursISO);

    let remindersSent = 0;
    for (const row of expiringSubs || []) {
      const { data: prof } = await supabase
        .from('profiles')
        .select('full_name, auto_debit_enabled, reminder_sent_for_expiry')
        .eq('id', row.user_id)
        .single();
      if (!prof) continue;
      if (prof.reminder_sent_for_expiry === row.expires_at) continue; // already reminded this cycle

      const email = await getUserEmail(row.user_id);
      if (!email) continue;

      const bodyHtml = prof.auto_debit_enabled
        ? `<p>Your ScoreWise Mock Exam pass expires on <strong>${formatWATDate(row.expires_at)} WAT</strong>.</p>
           <p>Because <strong>Weekly Auto-Debit is ON</strong>, your card will automatically be billed <strong>₦${plan ? plan.price_ngn : 500}</strong> upon expiry for another ${plan ? plan.days : 7} days of uninterrupted practice. You can cancel anytime on your Profile page.</p>`
        : `<p>Your ScoreWise Mock Exam pass expires in less than 24 hours (<strong>${formatWATDate(row.expires_at)} WAT</strong>).</p>
           <p>Renew your pass for <strong>₦${plan ? plan.price_ngn : 500}</strong> to keep practicing timed JAMB CBT questions without interruption.</p>`;

      await sendEmail({
        to: email,
        subject: prof.auto_debit_enabled
          ? `Upcoming Auto-Renewal: ScoreWise Mock Exam Pass (₦${plan ? plan.price_ngn : 500})`
          : 'Reminder: Your ScoreWise Mock Exam Pass Expires Tomorrow',
        html: buildEmailHtml({
          title: 'Your Pass Expires Soon',
          studentName: prof.full_name,
          bodyHtml,
          ctaText: prof.auto_debit_enabled ? 'Manage Subscription' : 'Renew Pass Now',
          ctaUrl: `${process.env.PORTAL_URL}/#/profile`
        })
      });

      await supabase.from('profiles').update({ reminder_sent_for_expiry: row.expires_at }).eq('id', row.user_id);
      remindersSent++;
    }

    // ---- TASK B: weekly auto-debit renewals for students whose pass has just expired ----
    const { data: expiredSubs } = await supabase
      .from('subscriptions')
      .select('user_id, expires_at')
      .eq('status', 'active')
      .lte('expires_at', nowISO);

    const dueUserIds = Array.from(new Set((expiredSubs || []).map(r => r.user_id)));
    let renewedCount = 0;

    if (dueUserIds.length && plan) {
      const { data: dueProfiles } = await supabase
        .from('profiles')
        .select('id, full_name, auto_debit_enabled, payment_authorization_code')
        .in('id', dueUserIds)
        .eq('auto_debit_enabled', true)
        .not('payment_authorization_code', 'is', null);

      for (const prof of dueProfiles || []) {
        // Skip anyone who already has a newer active subscription (e.g. they paid manually).
        const stillDue = (await currentActiveExpiry(prof.id)) <= now.getTime();
        if (!stillDue) continue;

        const email = await getUserEmail(prof.id);
        const renewalRef = `SW_RENEW_${prof.id.slice(0, 8)}_${Date.now()}`;
        try {
          const chargeRes = await axios.post(
            `${PAYSTACK_BASE_URL}/transaction/charge_authorization`,
            {
              authorization_code: prof.payment_authorization_code,
              email: email,
              amount: Math.round(plan.price_ngn * 100), // Paystack takes kobo
              reference: renewalRef
            },
            { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
          );

          if (chargeRes.data.status && chargeRes.data.data && chargeRes.data.data.status === 'success') {
            const { data: payment } = await supabase
              .from('payments')
              .insert({
                user_id: prof.id,
                provider: 'paystack',
                reference: renewalRef,
                plan_code: PLAN_CODE,
                amount_ngn: plan.price_ngn,
                status: 'success',
                verified: true,
                paid_at: new Date().toISOString()
              })
              .select('id, expires_at')
              .single();

            const sub = await grantDays(prof.id, plan.days, payment ? payment.id : null, 'Paystack auto-renewal');
            await supabase.from('profiles').update({ reminder_sent_for_expiry: null }).eq('id', prof.id);

            await sendEmail({
              to: email,
              subject: 'Auto-Renewal Receipt: ScoreWise Mock Exam Pass Extended',
              html: buildEmailHtml({
                title: `Weekly Auto-Renewal Successful — ₦${plan.price_ngn.toLocaleString()}`,
                studentName: prof.full_name,
                bodyHtml: `
                  <p>Your ScoreWise Mock Exam subscription has automatically renewed for another ${plan.days} days.</p>
                  <p><strong>Reference:</strong> ${renewalRef}<br/>
                  <strong>New Expiry Date:</strong> ${formatWATDate(sub.expires_at)} WAT</p>
                `,
                ctaText: 'Go to Mock Exam',
                ctaUrl: `${process.env.PORTAL_URL}/#/exam`
              })
            });

            renewedCount++;
          } else {
            throw new Error('Charge status not success');
          }
        } catch (chargeErr) {
          console.error(`Auto-debit failed for ${prof.id}:`, chargeErr.response ? chargeErr.response.data : chargeErr.message);
          await supabase.from('profiles').update({ auto_debit_enabled: false }).eq('id', prof.id);
          await sendEmail({
            to: email,
            subject: 'Action Needed: ScoreWise Weekly Auto-Renewal Failed',
            html: buildEmailHtml({
              title: 'Weekly Auto-Debit Unsuccessful',
              studentName: prof.full_name,
              bodyHtml: `
                <p>We could not process your ₦${plan.price_ngn} weekly auto-renewal (due to insufficient funds, bank restriction, or an expired card).</p>
                <p>Auto-debit has been paused. Please pay manually via Card or Bank Transfer to unlock Mock Exams again.</p>
              `,
              ctaText: 'Unlock Mock Exams',
              ctaUrl: `${process.env.PORTAL_URL}/#/exam`
            })
          });
        }
      }
    }

    return res.json({ remindersSent, renewed: renewedCount });
  } catch (err) {
    console.error('Cron task error:', err);
    sendWhatsAppAlert('🚨 ScoreWise: the scheduled cron task (reminders/auto-renewals) crashed: ' + err.message + '. Check Render logs now.');
    return res.status(500).json({ error: 'Cron task failed' });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`ScoreWise server listening on port ${PORT}`));
