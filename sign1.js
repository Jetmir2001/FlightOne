 localStorage.setItem("flynowLoggedIn", "true");

 
 
 
 
 
 
 
 
 
 document.addEventListener("DOMContentLoaded", () => {

  /* ================= ELEMENTS ================= */
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const rememberMe = document.getElementById("rememberMe");

  const signupName = document.getElementById("signupName");
  const signupEmail = document.getElementById("signupEmail");
  const signupPassword = document.getElementById("signupPassword");
  const signupConfirm = document.getElementById("signupConfirm");

  const forgotBtn = document.getElementById("forgotBtn");
  const modal = document.getElementById("forgotModal");
  const closeModal = document.getElementById("closeModal");
  const sendReset = document.getElementById("sendReset");
  const resetEmail = document.getElementById("resetEmail");

  const tabs = document.querySelectorAll(".auth-tab");
  const forms = document.querySelectorAll(".auth-form");

  /* ================= HELPERS ================= */
  function showError(input, message) {
    const error = input.parentElement.querySelector(".error");
    input.classList.add("input-error");
    error.textContent = message;
    error.style.display = "block";
  }

  function clearError(input) {
    const error = input.parentElement.querySelector(".error");
    input.classList.remove("input-error");
    error.textContent = "";
    error.style.display = "none";
  }

  function clearAllErrors() {
    document.querySelectorAll(".error").forEach(e => {
      e.textContent = "";
      e.style.display = "none";
    });
    document.querySelectorAll("input").forEach(i =>
      i.classList.remove("input-error")
    );
  }

  function isEmailValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ================= TABS ================= */
  function switchTab(tabName) {
    tabs.forEach(t => t.classList.remove("active"));
    forms.forEach(f => f.classList.remove("active"));

    document.querySelector(`[data-tab="${tabName}"]`).classList.add("active");
    document.getElementById(tabName + "Form").classList.add("active");

    clearAllErrors();
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  /* ================= SIGNUP ================= */
  signupForm.addEventListener("submit", e => {
    e.preventDefault();

    let valid = true;

    if (!signupName.value.trim()) {
      showError(signupName, "Full name required");
      valid = false;
    } else clearError(signupName);

    if (!isEmailValid(signupEmail.value)) {
      showError(signupEmail, "Invalid email");
      valid = false;
    } else clearError(signupEmail);

    if (signupPassword.value.length < 8) {
      showError(signupPassword, "Min 8 characters");
      valid = false;
    } else clearError(signupPassword);

    if (signupConfirm.value !== signupPassword.value) {
      showError(signupConfirm, "Passwords do not match");
      valid = false;
    } else clearError(signupConfirm);

    if (!valid) return;

    const user = {
      name: signupName.value.trim(),
      email: signupEmail.value.trim(),
      password: signupPassword.value
    };

    localStorage.setItem("flynowUser", JSON.stringify(user));

    alert("Account created successfully!");
    signupForm.reset();
    switchTab("login");
  });

  /* ================= LOGIN ================= */
  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("flynowUser"));

    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (
      loginEmail.value.trim() === storedUser.email &&
      loginPassword.value === storedUser.password
    ) {
      localStorage.setItem("flynowLoggedIn", "true");
      alert("Login successful!");
      window.location.href = "flight.html";
    } else {
      alert("Invalid email or password");
    }
  });

  /* ================= INPUT CLEAR ================= */
  document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => clearError(input));
  });

  /* ================= FORGOT PASSWORD ================= */
  forgotBtn.addEventListener("click", () => modal.classList.add("active"));
  closeModal.addEventListener("click", () => modal.classList.remove("active"));

  sendReset.addEventListener("click", () => {
    if (!resetEmail.value.trim()) {
      alert("Enter your email");
      return;
    }
    alert("Password reset link sent!");
    modal.classList.remove("active");
    resetEmail.value = "";
  });

});
