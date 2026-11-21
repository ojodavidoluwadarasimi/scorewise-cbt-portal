// ScoreWise authentication: Supabase registration, login, email OTP verification and persistent sessions.
(function () {
  "use strict";

  // Replace these two values with your Supabase project credentials.
  // Use the publishable key, NOT the service_role key.
  var SUPABASE_URL = "https://cpwlavvgxuozqwlsrljb.supabase.co";
  var SUPABASE_KEY = "sb_publishable_1JwwxWbsR6dpmvIVBfUSRA_2mME_VAW";

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error("ScoreWise: Supabase JavaScript library was not loaded.");
    return;
  }

  if (
    SUPABASE_URL.indexOf("YOUR_") === 0 ||
    SUPABASE_KEY.indexOf("YOUR_") === 0
  ) {
    console.error("ScoreWise: Add your Supabase URL and publishable key in js/auth.js.");
    return;
  }

  var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  // ---------- Pending signup verification: survives a page refresh, never the password or the code ----------
  var PENDING_KEY = "scorewise:pendingVerify";
  var RESEND_SECONDS = 45;

  function getPending() {
    try {
      var raw = window.sessionStorage.getItem(PENDING_KEY);
      var data = raw ? JSON.parse(raw) : null;
      return data && data.email ? data : null;
    } catch (e) { return null; }
  }
  function setPending(email, name, resendAt) {
    try {
      window.sessionStorage.setItem(PENDING_KEY, JSON.stringify({
        email: email,
        name: name || "",
        resendAt: resendAt || (Date.now() + RESEND_SECONDS * 1000)
      }));
    } catch (e) {}
  }
  function clearPending() {
    try { window.sessionStorage.removeItem(PENDING_KEY); } catch (e) {}
  }

  var auth = {
    client: client,

    getSession: async function () {
      var result = await client.auth.getSession();
      if (result.error) throw result.error;
      return result.data.session;
    },

    getUser: async function () {
      var result = await client.auth.getUser();
      if (result.error) throw result.error;
      return result.data.user;
    },

    signUp: async function (name, email, password) {
      var result = await client.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: name
          }
        }
      });

      if (result.error) throw result.error;
      return result.data;
    },

    signIn: async function (email, password) {
      var result = await client.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (result.error) throw result.error;
      return result.data;
    },

    // Verifies the 6 digit code the user received by email for a pending signup.
    // Uses Supabase Auth's own OTP verification, the same token the confirmation link uses.
    verifyOtp: async function (email, token) {
      var result = await client.auth.verifyOtp({
        email: email,
        token: token,
        type: "signup"
      });
      if (result.error) throw result.error;
      return result.data;
    },

    // Asks Supabase to resend the signup confirmation email (code and link together).
    resendOtp: async function (email) {
      var result = await client.auth.resend({
        type: "signup",
        email: email
      });
      if (result.error) throw result.error;
      return result.data;
    },

    signOut: async function () {
      var result = await client.auth.signOut();
      if (result.error) throw result.error;
    },

    getAccessToken: async function () {
      var session = await auth.getSession();
      return session ? session.access_token : null;
    },

    onAuthStateChange: function (callback) {
      return client.auth.onAuthStateChange(callback);
    },

    signInWithGoogle: async function () {
      var result = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + window.location.pathname }
      });
      if (result.error) throw result.error;
    },

    renderAuth: function (container) {
      var pendingAtOpen = getPending();
      var mode = pendingAtOpen ? "otp" : "login";
      // Carried between redraws: the email and name the OTP screen is verifying, and anything
      // the user asked to carry over when choosing to use a different email.
      var otpEmail = pendingAtOpen ? pendingAtOpen.email : "";
      var otpName = pendingAtOpen ? pendingAtOpen.name : "";
      var prefillEmail = "", prefillName = "";
      var resendInterval = null;

      var GOOGLE_ICON =
        '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">' +
        '<path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>' +
        '<path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/>' +
        '<path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/>' +
        '<path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>' +
        '</svg>';

      container.innerHTML =
        '<section class="sw-auth"><div class="sw-auth-card">' +
          '<div class="sw-auth-brand">Score<b>Wise</b></div>' +
          '<div class="sw-auth-body" id="swAuthBody"></div>' +
        '</div></section>';

      var body = container.querySelector("#swAuthBody");
      var busy = false;

      function field(id, name, type, label, auto, placeholder, extra, value) {
        return '<div class="sw-auth-field">' +
          '<label class="sw-auth-label" for="' + id + '">' + label + '</label>' +
          '<input class="sw-auth-input" id="' + id + '" name="' + name + '" type="' + type + '" autocomplete="' + auto +
          '" placeholder="' + placeholder + '"' + (extra || "") +
          (value ? ' value="' + escHtml(value) + '"' : "") + ' required></div>';
      }

      function stopResendTimer() {
        if (resendInterval) { clearInterval(resendInterval); resendInterval = null; }
      }

      function draw(direction) {
        stopResendTimer();
        if (mode === "otp") return drawOtp(direction);

        var isSignup = mode === "signup";
        var fillEmail = prefillEmail, fillName = prefillName;
        prefillEmail = ""; prefillName = "";

        body.className = "sw-auth-body sw-in-" + (direction || "first");
        body.innerHTML =
          '<div class="sw-auth-eyebrow">YOUR LEARNING SPACE</div>' +
          '<h1>' + (isSignup ? "Create your account" : "Welcome back") + '</h1>' +
          '<p class="sw-auth-subtitle">' +
            (isSignup
              ? "Create an account to save your learning progress and exam results."
              : "Sign in to continue your preparation and access your saved progress.") +
          '</p>' +

          '<button class="sw-auth-google" id="swAuthGoogle" type="button">' + GOOGLE_ICON +
            '<span>Continue with Google</span></button>' +
          '<div class="sw-auth-or"><span>or use your email</span></div>' +

          '<form id="swAuthForm" novalidate>' +
            (isSignup ? field("swAuthName", "name", "text", "Full name", "name", "Your full name", "", fillName) : "") +
            field("swAuthEmail", "email", "email", "Email address", "email", "you@example.com", "", fillEmail) +
            field("swAuthPassword", "password", "password", "Password",
              isSignup ? "new-password" : "current-password",
              isSignup ? "At least 6 characters" : "Your password", ' minlength="6"') +
            (isSignup
              ? field("swAuthConfirm", "confirm", "password", "Confirm password", "new-password", "Repeat your password", ' minlength="6"') +
                '<label class="sw-auth-terms"><input type="checkbox" id="swAuthTerms" name="terms">' +
                '<span class="sw-auth-box" aria-hidden="true"></span>' +
                '<span>I agree to the <b>Terms and conditions</b> of ScoreWise.</span></label>'
              : "") +
            '<div id="swAuthMessage" class="sw-auth-message" role="status" aria-live="polite"></div>' +
            '<button class="sw-auth-submit" id="swAuthSubmit" type="submit">' +
              (isSignup ? "Create account" : "Sign in") +
            '</button>' +
          '</form>' +

          '<p class="sw-auth-switch">' +
            (isSignup ? "Already have an account?" : "New to ScoreWise?") +
            ' <button type="button" id="swAuthSwitch">' +
              (isSignup ? "Sign in" : "Create an account") +
            '</button>' +
          '</p>' +
          '<p class="sw-auth-security">Your account keeps your exam records and learning progress private.</p>';

        var form = body.querySelector("#swAuthForm");
        var message = body.querySelector("#swAuthMessage");
        var submit = body.querySelector("#swAuthSubmit");
        var googleBtn = body.querySelector("#swAuthGoogle");

        function show(text, ok) {
          message.textContent = text;
          message.className = "sw-auth-message" + (ok ? " sw-ok" : "");
        }

        function goTo(nextMode, nextDirection) {
          body.className = "sw-auth-body sw-out-" + (nextDirection === "right" ? "left" : "right");
          setTimeout(function () {
            mode = nextMode;
            draw(nextDirection);
          }, 230);
        }

        body.querySelector("#swAuthSwitch").addEventListener("click", function () {
          if (busy) return;
          goTo(isSignup ? "login" : "signup", isSignup ? "left" : "right");
        });

        googleBtn.addEventListener("click", async function () {
          if (busy) return;
          busy = true;
          googleBtn.disabled = true;
          show("Opening Google...", true);
          try {
            await auth.signInWithGoogle();
          } catch (error) {
            busy = false;
            googleBtn.disabled = false;
            show(error && error.message ? error.message : "Google sign in is not available right now.");
          }
        });

        form.addEventListener("submit", async function (event) {
          event.preventDefault();
          if (busy) return;

          var email = form.elements.email.value.trim();
          var password = form.elements.password.value;
          var name = isSignup ? form.elements.name.value.trim() : "";

          if (isSignup && !name) return show("Enter your full name.");
          if (!email) return show("Enter your email address.");
          if (password.length < 6) return show("Your password must be at least 6 characters.");
          if (isSignup && form.elements.confirm.value !== password) return show("The two passwords do not match.");
          if (isSignup && !form.elements.terms.checked) return show("Please agree to the terms and conditions to continue.");

          busy = true;
          submit.disabled = true;
          submit.textContent = isSignup ? "Creating account..." : "Signing in...";
          show("");

          try {
            if (isSignup) {
              var data = await auth.signUp(name, email, password);

              // Supabase answers a repeat signup against an already verified email with a look alike
              // success (no error, no session, and an empty identities list) so that an attacker
              // cannot use signup to discover which emails are registered. Treat that the same way.
              var alreadyRegistered = !!(data && data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0 && !data.session);
              if (alreadyRegistered) {
                busy = false;
                submit.disabled = false;
                submit.textContent = "Create account";
                return show("An account already exists with this email. Try signing in, or use a different email address.");
              }

              if (data.session) {
                show("Account created. Opening ScoreWise...", true);
                if (typeof auth.onSuccess === "function") await auth.onSuccess();
                return;
              }

              // Email confirmation is required: move to the OTP screen instead of ending here.
              otpEmail = email; otpName = name;
              setPending(email, name);
              goTo("otp", "right");
              return;
            }

            await auth.signIn(email, password);
            show("Signed in. Opening ScoreWise...", true);
            if (typeof auth.onSuccess === "function") await auth.onSuccess();
          } catch (error) {
            var msg = error && error.message ? error.message : "Authentication failed. Please try again.";

            if (!isSignup && /email.*not.*confirm/i.test(msg)) {
              // An unverified account tried to log in: send them back to verification rather
              // than leaving them stuck on a plain error.
              otpEmail = email; otpName = "";
              setPending(email, "", Date.now()); // resend is immediately available here
              busy = false;
              submit.disabled = false;
              submit.textContent = "Sign in";
              goTo("otp", "right");
              return;
            }

            busy = false;
            show(msg);
            submit.disabled = false;
            submit.textContent = isSignup ? "Create account" : "Sign in";
          }
        });
      }

      function drawOtp(direction) {
        var pending = getPending() || { email: otpEmail, name: otpName, resendAt: Date.now() + RESEND_SECONDS * 1000 };
        otpEmail = pending.email; otpName = pending.name;

        body.className = "sw-auth-body sw-in-" + (direction || "first");
        body.innerHTML =
          '<div class="sw-auth-eyebrow">ONE MORE STEP</div>' +
          '<h1>Verify your email</h1>' +
          '<p class="sw-auth-subtitle">We have sent a 6-digit verification code to <b>' + escHtml(otpEmail) +
            '</b>. Enter it below to verify your account and start using ScoreWise. ' +
            'Alternatively, you can verify by clicking the confirmation link in the same email.</p>' +

          '<form id="swOtpForm" novalidate>' +
            '<div class="sw-otp-group" id="swOtpGroup" role="group" aria-label="6 digit verification code">' +
              [0, 1, 2, 3, 4, 5].map(function (i) {
                return '<input class="sw-otp-cell" type="text" inputmode="numeric" autocomplete="one-time-code" ' +
                  'pattern="[0-9]*" maxlength="1" aria-label="Digit ' + (i + 1) + ' of 6" data-i="' + i + '">';
              }).join("") +
            '</div>' +
            '<div id="swOtpMessage" class="sw-auth-message" role="status" aria-live="polite"></div>' +
            '<button class="sw-auth-submit" id="swOtpVerify" type="submit">Verify email</button>' +
          '</form>' +

          '<p class="sw-otp-resend-row"><button type="button" class="sw-otp-link" id="swOtpResend" disabled>Resend code</button></p>' +
          '<p class="sw-auth-switch">' +
            '<button type="button" id="swOtpChangeEmail">Use a different email</button>' +
            ' &middot; ' +
            '<button type="button" id="swOtpToLogin">Already verified? Sign in</button>' +
          '</p>' +
          '<p class="sw-auth-security">Your account keeps your exam records and learning progress private.</p>';

        var form = body.querySelector("#swOtpForm");
        var message = body.querySelector("#swOtpMessage");
        var verifyBtn = body.querySelector("#swOtpVerify");
        var resendBtn = body.querySelector("#swOtpResend");
        var changeEmailBtn = body.querySelector("#swOtpChangeEmail");
        var toLoginBtn = body.querySelector("#swOtpToLogin");
        var cells = Array.prototype.slice.call(body.querySelectorAll(".sw-otp-cell"));
        var otpBusy = false, resendBusy = false;

        function show(text, ok) {
          message.textContent = text;
          message.className = "sw-auth-message" + (ok ? " sw-ok" : "");
        }

        function otpValue() { return cells.map(function (c) { return c.value; }).join(""); }
        function clearCells() { cells.forEach(function (c) { c.value = ""; }); if (cells[0]) cells[0].focus(); }

        function tickResend() {
          var cur = getPending();
          var at = cur ? cur.resendAt : Date.now();
          var left = Math.ceil((at - Date.now()) / 1000);
          if (left <= 0) {
            stopResendTimer();
            resendBtn.disabled = false;
            resendBtn.textContent = "Resend code";
          } else {
            resendBtn.disabled = true;
            resendBtn.textContent = "Resend code in " + left + "s";
          }
        }
        function startResendCountdown(seconds) {
          setPending(otpEmail, otpName, Date.now() + seconds * 1000);
          stopResendTimer();
          tickResend();
          resendInterval = setInterval(tickResend, 250);
        }
        startResendCountdown(Math.max(0, Math.ceil((pending.resendAt - Date.now()) / 1000)));

        cells.forEach(function (cell, idx) {
          cell.addEventListener("input", function () {
            cell.value = cell.value.replace(/[^0-9]/g, "").slice(-1);
            if (cell.value && idx < cells.length - 1) cells[idx + 1].focus();
            if (otpValue().length === 6 && !otpBusy) doVerify();
          });
          cell.addEventListener("keydown", function (e) {
            if (e.key === "Backspace" && !cell.value && idx > 0) { cells[idx - 1].focus(); }
          });
          cell.addEventListener("paste", function (e) {
            var text = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/[^0-9]/g, "");
            if (!text) return;
            e.preventDefault();
            for (var k = 0; k < cells.length; k++) cells[k].value = text.charAt(k) || "";
            var next = Math.min(text.length, cells.length) - 1;
            if (next >= 0) cells[next].focus();
            if (otpValue().length === 6 && !otpBusy) doVerify();
          });
        });

        async function doVerify() {
          if (otpBusy) return;
          var code = otpValue();
          if (code.length !== 6) return show("Enter all 6 digits of the code.");

          otpBusy = true;
          verifyBtn.disabled = true;
          verifyBtn.textContent = "Verifying...";
          show("");

          try {
            await auth.verifyOtp(otpEmail, code);
            stopResendTimer();
            clearPending();
            show("Email verified. Opening ScoreWise...", true);
            if (typeof auth.onSuccess === "function") await auth.onSuccess();
          } catch (error) {
            // The account may have just been verified through the confirmation link instead
            // (both methods consume the same underlying code), so check for a session before
            // treating this as a failure.
            try {
              var session = await auth.getSession();
              if (session) {
                stopResendTimer();
                clearPending();
                show("Email already verified. Opening ScoreWise...", true);
                if (typeof auth.onSuccess === "function") await auth.onSuccess();
                return;
              }
            } catch (e2) { /* fall through to the error message below */ }

            otpBusy = false;
            verifyBtn.disabled = false;
            verifyBtn.textContent = "Verify email";
            var msg = error && error.message ? error.message : "Verification failed. Please try again.";
            if (/expired/i.test(msg)) msg = "This code has expired. Request a new one below.";
            else if (/invalid|not found/i.test(msg)) msg = "That code is not correct. Check the digits and try again.";
            show(msg);
            clearCells();
          }
        }
        form.addEventListener("submit", function (event) { event.preventDefault(); doVerify(); });

        resendBtn.addEventListener("click", async function () {
          if (resendBtn.disabled || resendBusy) return;
          resendBusy = true;
          resendBtn.disabled = true;
          var prevText = resendBtn.textContent;
          resendBtn.textContent = "Sending...";
          try {
            await auth.resendOtp(otpEmail);
            show("A new code is on its way to your email.", true);
            startResendCountdown(RESEND_SECONDS);
          } catch (error) {
            var msg = error && error.message ? error.message : "Could not resend the code. Please try again.";
            var waitMatch = msg.match(/(\d+)\s*second/i);
            show(msg);
            if (waitMatch) { startResendCountdown(Number(waitMatch[1])); }
            else { resendBtn.disabled = false; resendBtn.textContent = prevText; }
          } finally {
            resendBusy = false;
          }
        });

        changeEmailBtn.addEventListener("click", function () {
          if (otpBusy) return;
          stopResendTimer();
          prefillEmail = otpEmail; prefillName = otpName;
          clearPending();
          mode = "signup";
          body.className = "sw-auth-body sw-out-right";
          setTimeout(function () { draw("left"); }, 230);
        });

        toLoginBtn.addEventListener("click", function () {
          if (otpBusy) return;
          stopResendTimer();
          mode = "login";
          body.className = "sw-auth-body sw-out-right";
          setTimeout(function () { draw("left"); }, 230);
        });

        if (cells[0]) cells[0].focus();
      }

      function escHtml(s) {
        return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }

      draw("first");
    }
  };

  // Log out link: added to the main menu while a user is signed in.
  function syncLogout(session) {
    var nav = document.getElementById("navLinks");
    if (!nav) return;
    var existing = document.getElementById("swLogout");

    if (session && !existing) {
      var link = document.createElement("a");
      link.id = "swLogout";
      link.className = "sw-logout";
      link.href = "#/";
      link.textContent = "Log out";
      link.addEventListener("click", function (event) {
        event.preventDefault();
        link.textContent = "Logging out...";
        auth.signOut().catch(function () {}).then(function () {
          window.location.hash = "#/";
          window.location.reload();
        });
      });
      nav.appendChild(link);
    } else if (!session && existing) {
      existing.remove();
    }
  }

  client.auth.onAuthStateChange(function (event, session) {
    syncLogout(session);
    if (event === "SIGNED_IN" && session) clearPending();
  });

  window.ScoreWiseAuth = auth;
})();
