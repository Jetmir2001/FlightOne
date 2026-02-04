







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
































//navbar
const toggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

toggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});











const cars = [
  {
    name: "Toyota Corolla",
    type: "Economy",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    doors: 4,
    luggage: "2 bags",
    ac: true,
    brand: "Toyota",
    price: 45,
    image: "golf.jpg"
  },
  {
    name: "BMW X5",
    type: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 5,
    doors: 5,
    luggage: "4 bags",
    ac: true,
    brand: "BMW",
    price: 120,
    image: "bmm.jpg"
  },
  {
    name: "Audi A4",
    type: "Compact",
    transmission: "Manual",
    fuel: "Petrol",
    seats: 4,
    doors: 4,
    luggage: "3 bags",
    ac: true,
    brand: "Audi",
    price: 80,
    image: "adi.jpg"
  },
  {
    name: "Mercedes V-Class",
    type: "Van",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    doors: 5,
    luggage: "6 bags",
    ac: true,
    brand: "Mercedes",
    price: 150,
    image: "class.jpg"
  },
  {
    name: "Volkswagen Golf",
    type: "Compact",
    transmission: "Manual",
    fuel: "Hybrid",
    seats: 4,
    doors: 4,
    luggage: "2 bags",
    ac: true,
    brand: "Volkswagen",
    price: 70,
    image: "vv.jpg"
  },
  {
    name: "Tesla Model S",
    type: "Luxury",
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    doors: 4,
    luggage: "3 bags",
    ac: true,
    brand: "Tesla",
    price: 200,
    image: "teslas.jpg"
  }
];









const carResults = document.getElementById("carResults");
const searchInput = document.getElementById("searchCars");
const sortSelect = document.getElementById("sortSelect");

const typeButtons = document.querySelectorAll("#typePills button");
const transButtons = document.querySelectorAll("#transPills button");
const fuelButtons = document.querySelectorAll("#fuelPills button");
const seatButtons = document.querySelectorAll("#seatPills button");
const brandCheckboxes = document.querySelectorAll(".brand-filter");

const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");

const applyFiltersBtn = document.getElementById("applyFilters");
const resetFiltersBtn = document.getElementById("resetFilters");

// Render car cards
function renderCars(list) {
  const carContainer = document.getElementById("carResults");
  carContainer.innerHTML = "";

  if (list.length === 0) {
    carContainer.innerHTML = `<p>No cars match your filters.</p>`;
    return;
  }

  list.forEach((car, index) => { // <-- add index here
    const card = document.createElement("div");
    card.classList.add("car-card");

    // stagger animation delay for smooth effect
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <div class="info">
        <h3>${car.name}</h3>
        <p>${car.type} | ${car.transmission} | ${car.fuel}</p>
        <div class="badges">
          <span class="badge">${car.seats} Seats</span>
          <span class="badge">${car.doors} Doors</span>
          <span class="badge">${car.luggage}</span>
          ${car.ac ? '<span class="badge">AC</span>' : ''}
          <span class="badge">${car.brand}</span>
        </div>
        <div class="price-row">
          <span class="price">€${car.price}/day</span>
          <button class="rent-btn">Rent Now</button>
        </div>
      </div>
    `;

    // Connect to booking page
    card.querySelector(".rent-btn").addEventListener("click", () => {
      sessionStorage.setItem("selectedCar", JSON.stringify(car));
      window.location.href = "carbook.html"; 
    });

    carContainer.appendChild(card);
  });
}



// Get selected filter values
function getSelectedValues(buttons) {
  return Array.from(buttons)
    .filter(btn => btn.classList.contains("active"))
    .map(btn => btn.dataset.value);
}

function getSelectedBrands() {
  return Array.from(brandCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
}

// Apply all filters
function applyFilters() {
  let filtered = cars.slice();

  const typeFilter = getSelectedValues(typeButtons);
  if (typeFilter.length > 0) filtered = filtered.filter(c => typeFilter.includes(c.type));

  const transFilter = getSelectedValues(transButtons);
  if (transFilter.length > 0) filtered = filtered.filter(c => transFilter.includes(c.transmission));

  const fuelFilter = getSelectedValues(fuelButtons);
  if (fuelFilter.length > 0) filtered = filtered.filter(c => fuelFilter.includes(c.fuel));

  const seatFilter = getSelectedValues(seatButtons);
  if (seatFilter.length > 0) filtered = filtered.filter(c => seatFilter.includes(String(c.seats)));

  const brandFilter = getSelectedBrands();
  if (brandFilter.length > 0) filtered = filtered.filter(c => brandFilter.includes(c.brand));

  const minPrice = parseFloat(minPriceInput.value);
  const maxPrice = parseFloat(maxPriceInput.value);
  if (!isNaN(minPrice)) filtered = filtered.filter(c => c.price >= minPrice);
  if (!isNaN(maxPrice)) filtered = filtered.filter(c => c.price <= maxPrice);

  const searchTerm = searchInput.value.toLowerCase();
  if (searchTerm) filtered = filtered.filter(c => c.name.toLowerCase().includes(searchTerm));

  // Sort
  const sortValue = sortSelect.value;
  if (sortValue === "priceLow") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "priceHigh") filtered.sort((a, b) => b.price - a.price);
  if (sortValue === "seatsHigh") filtered.sort((a, b) => b.seats - a.seats);
  if (sortValue === "brandAZ") filtered.sort((a, b) => a.brand.localeCompare(b.brand));

  renderCars(filtered);
}

// Toggle active button class
function toggleActive(event) {
  const btn = event.target;
  btn.classList.toggle("active");
}

// Event listeners for filter buttons
[typeButtons, transButtons, fuelButtons, seatButtons].forEach(group => {
  group.forEach(btn => btn.addEventListener("click", toggleActive));
});

// Apply and reset filters
applyFiltersBtn.addEventListener("click", applyFilters);
resetFiltersBtn.addEventListener("click", () => {
  // Reset buttons
  [typeButtons, transButtons, fuelButtons, seatButtons].forEach(group => {
    group.forEach(btn => btn.classList.remove("active"));
  });
  // Reset checkboxes
  brandCheckboxes.forEach(cb => cb.checked = false);
  // Reset price and search
  minPriceInput.value = "";
  maxPriceInput.value = "";
  searchInput.value = "";
  sortSelect.value = "";
  renderCars(cars);
});

// Search & Sort live
searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// Initial render
renderCars(cars);
