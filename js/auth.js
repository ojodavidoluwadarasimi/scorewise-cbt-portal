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

    renderAuth: function (container) {
      var mode = "login";

      function draw() {
        var isSignup = mode === "signup";

        container.innerHTML =
          '<section class="sw-auth">' +
            '<div class="sw-auth-card">' +
              '<div class="sw-auth-brand">Score<b>Wise</b></div>' +
              '<div class="sw-auth-eyebrow">YOUR LEARNING SPACE</div>' +
              '<h1>' + (isSignup ? "Create your account" : "Welcome back") + '</h1>' +
              '<p class="sw-auth-subtitle">' +
                (isSignup
                  ? "Create an account to save your learning progress and exam results."
                  : "Sign in to continue your preparation and access your saved progress.") +
              '</p>' +

              '<form id="swAuthForm">' +
                (isSignup
                  ? '<label class="sw-auth-label" for="swAuthName">Full name</label>' +
                    '<input class="sw-auth-input" id="swAuthName" name="name" type="text" autocomplete="name" placeholder="Your full name" required>'
                  : '') +

                '<label class="sw-auth-label" for="swAuthEmail">Email address</label>' +
                '<input class="sw-auth-input" id="swAuthEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>' +

                '<label class="sw-auth-label" for="swAuthPassword">Password</label>' +
                '<input class="sw-auth-input" id="swAuthPassword" name="password" type="password" autocomplete="' +
                  (isSignup ? "new-password" : "current-password") +
                  '" placeholder="' + (isSignup ? "At least 6 characters" : "Your password") +
                  '" minlength="6" required>' +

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
              '<p class="sw-auth-security">Your account keeps your exam records and learning progress private.</p>' +
            '</div>' +
          '</section>';

        var form = container.querySelector("#swAuthForm");
        var message = container.querySelector("#swAuthMessage");
        var submit = container.querySelector("#swAuthSubmit");

        container.querySelector("#swAuthSwitch").addEventListener("click", function () {
          mode = isSignup ? "login" : "signup";
          draw();
        });

        form.addEventListener("submit", async function (event) {
          event.preventDefault();

          var email = form.elements.email.value.trim();
          var password = form.elements.password.value;
          var name = isSignup ? form.elements.name.value.trim() : "";

          if (isSignup && !name) {
            message.textContent = "Enter your full name.";
            return;
          }

          submit.disabled = true;
          submit.textContent = isSignup ? "Creating account..." : "Signing in...";
          message.textContent = "";

          try {
            if (isSignup) {
              var data = await auth.signUp(name, email, password);

              if (data.session) {
                message.textContent = "Account created. Opening ScoreWise...";
              } else {
                message.textContent = "Account created. Check your email to confirm your account, then sign in.";
              }
            } else {
              await auth.signIn(email, password);
              message.textContent = "Signed in. Opening ScoreWise...";
            }

            if (
  typeof auth.onSuccess === "function" &&
  (!isSignup || data.session)
) {
  await auth.onSuccess();
            }
            
            }
          } catch (error) {
            message.textContent = error && error.message
              ? error.message
              : "Authentication failed. Please try again.";
            submit.disabled = false;
            submit.textContent = isSignup ? "Create account" : "Sign in";
          }
        });
      }

      draw();
    }
  };

  window.ScoreWiseAuth = auth;
})();
