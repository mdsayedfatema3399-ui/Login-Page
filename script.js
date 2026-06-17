const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

togglePassword.addEventListener("click", () => {
  const showing = password.type === "text";
  password.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Show" : "Hide";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  emailError.textContent = "";
  passwordError.textContent = "";
  successMsg.textContent = "";

  let valid = true;

  if (email.value.trim() === "") {
    emailError.textContent = "Email or username is required.";
    valid = false;
  }

  if (password.value.trim() === "") {
    passwordError.textContent = "Password is required.";
    valid = false;
  } else if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Login design is ready. Connect backend later.";
  }
});
