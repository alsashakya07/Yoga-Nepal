(function () {
  "use strict";
  const form = document.getElementById("signin-form");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const emailErr = document.getElementById("email-error");
  const passErr = document.getElementById("password-error");
  const toggle = document.getElementById("toggle-pw");
  const btn = document.getElementById("signin-btn");
  const spinner = btn.querySelector(".spinner");
  const btnText = btn.querySelector(".btn-text");

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  toggle.addEventListener("click", function () {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let ok = true;
    emailErr.textContent = "";
    passErr.textContent = "";

    if (!email.value.trim()) { emailErr.textContent = "Email is required."; ok = false; }
    else if (!validEmail(email.value.trim())) { emailErr.textContent = "Enter a valid email address."; ok = false; }

    if (!password.value) { passErr.textContent = "Password is required."; ok = false; }
    else if (password.value.length < 6) { passErr.textContent = "Password must be at least 6 characters."; ok = false; }

    if (!ok) return;

    btn.disabled = true;
    spinner.hidden = false;
    btnText.textContent = "Signing in...";

    setTimeout(function () {
      btn.disabled = false;
      spinner.hidden = true;
      btnText.textContent = "Sign In";
      window.location.href = "index.html";
    }, 1200);
  });
})();
