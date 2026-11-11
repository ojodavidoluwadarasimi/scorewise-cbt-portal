// ScoreWise authentication: Supabase registration, login and persistent sessions.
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
      var mode = "login";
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

      function field(id, name, type, label, auto, placeholder, extra) {
        return '<div class="sw-auth-field">' +
          '<label class="sw-auth-label" for="' + id + '">' + label + '</label>' +
          '<input class="sw-auth-input" id="' + id + '" name="' + name + '" type="' + type + '" autocomplete="' + auto +
          '" placeholder="' + placeholder + '"' + (extra || "") + ' required></div>';
      }

      function draw(direction) {
        var isSignup = mode === "signup";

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
            (isSignup ? field("swAuthName", "name", "text", "Full name", "name", "Your full name") : "") +
            field("swAuthEmail", "email", "email", "Email address", "email", "you@example.com") +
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

        body.querySelector("#swAuthSwitch").addEventListener("click", function () {
          if (busy) return;
          var goingToSignup = !isSignup;
          body.className = "sw-auth-body sw-out-" + (goingToSignup ? "left" : "right");
          setTimeout(function () {
            mode = goingToSignup ? "signup" : "login";
            draw(goingToSignup ? "right" : "left");
          }, 230);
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
            var data = null;
            if (isSignup) {
              data = await auth.signUp(name, email, password);
              show(data.session
                ? "Account created. Opening ScoreWise..."
                : "Account created. Check your email to confirm your account, then sign in.", true);
            } else {
              await auth.signIn(email, password);
              show("Signed in. Opening ScoreWise...", true);
            }

            if (typeof auth.onSuccess === "function" && (!isSignup || (data && data.session))) {
              await auth.onSuccess();
            }
            if (isSignup && data && !data.session) {
              busy = false;
              submit.disabled = false;
              submit.textContent = "Create account";
            }
          } catch (error) {
            busy = false;
            show(error && error.message ? error.message : "Authentication failed. Please try again.");
            submit.disabled = false;
            submit.textContent = isSignup ? "Create account" : "Sign in";
          }
        });
      }

      draw("first");
    }
  };

  window.ScoreWiseAuth = auth;
})();
