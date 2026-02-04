 const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  hamburger.classList.toggle("active"); // toggle X animation
});















document.addEventListener("DOMContentLoaded", () => {
  const userMenu = document.querySelector(".user-menu");
  const avatar = document.getElementById("userAvatar");
  const logoutBtn = document.getElementById("logoutBtn");
  const signinBtn = document.getElementById("signinBtn");

  function isLoggedIn() {
    return localStorage.getItem("flynowLoggedIn") === "true";
  }

  function getUser() {
    return JSON.parse(localStorage.getItem("flynowUser"));
  }

  function renderAuthState() {
    if (isLoggedIn()) {
      const user = getUser();

      avatar.textContent = user.name.charAt(0).toUpperCase();
      avatar.title = user.name;

      userMenu.style.display = "block";
      signinBtn.style.display = "none";
    } else {
      userMenu.style.display = "none";
      signinBtn.style.display = "inline-flex";
    }
  }

  /* Avatar dropdown */
  avatar.addEventListener("click", (e) => {
    e.stopPropagation();
    userMenu.classList.toggle("active");
  });

  /* Logout */
logoutBtn.addEventListener("click", () => {
  // 1️ Add fade & shrink effect
  avatar.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  avatar.style.opacity = "0.5";
  avatar.style.transform = "scale(0.9)";

  // 2️ Delay the actual logout for realism
  setTimeout(() => {
    // remove login state
    localStorage.removeItem("flynowLoggedIn");

    // hide dropdown
    userMenu.classList.remove("active");

    // reset avatar style
    avatar.style.opacity = "1";
    avatar.style.transform = "scale(1)";

    // update navbar/signin button
    renderAuthState();
  }, 2000); // 0.5s delay
});


  /* Click outside */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".user-menu")) {
      userMenu.classList.remove("active");
    }
  });

  renderAuthState();
});








document.addEventListener("DOMContentLoaded", () => {
  // ================= TABS =================
  const tabs = document.querySelectorAll(".tab");
  const returnGroup = document.getElementById("returnGroup");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      returnGroup.style.display = tab.dataset.tab === "oneway" ? "none" : "block";
    });
  });

  // ================= FORM SUBMIT =================
  const bookingForm = document.getElementById("bookingForm");
  const spinner = document.getElementById("loadingSpinner");

  if (!bookingForm || !spinner) return;

  bookingForm.addEventListener("submit", e => {
    e.preventDefault();

    // 1️⃣ VALIDATION
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const departure = document.getElementById("departure").value;
    const returnDate = document.getElementById("return").value;
    const passengers = document.getElementById("passengers").value;
    const travelClass = document.getElementById("class").value;

    if (!from || !to || !departure) {
      alert("Please fill all required fields");
      return;
    }

    // 2️⃣ SAVE DATA
    const searchData = {
      from,
      to,
      departure,
      return: returnDate || null,
      passengers,
      class: travelClass
    };
    sessionStorage.setItem("searchData", JSON.stringify(searchData));

    // 3️⃣ SHOW SPINNER
    spinner.classList.add("show");

    // 4️⃣ REDIRECT AFTER REPAINT
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.location.href = "results.html";
      }, 800);
    });
  });

  // ================= ANIMATIONS =================
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle("active", entry.isIntersecting);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".animate").forEach(el => observer.observe(el));
});
