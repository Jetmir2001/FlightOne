 const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });



// ================================
// HOTEL DATA (same structure)
// ================================
const hotels = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    location: "Paris, France",
    price: 220,
    stars: 5,
    score: 9.1,
    facilities: ["wifi", "parking", "spa", "gym", "pool"],
    type: "hotel",
    popular: ["breakfast", "freeCancel"],
    image: "hotel1.jpg"
  },
  {
    id: 2,
    name: "Cozy Stay Apartments",
    location: "Berlin, Germany",
    price: 96,
    stars: 3,
    score: 8.4,
    facilities: ["wifi"],
    type: "apartment",
    popular: ["payLater"],
    image: "hotel2.jpg"
  },
  {
    id: 3,
    name: "Luxury Resort & Spa",
    location: "Dubai, UAE",
    price: 380,
    stars: 5,
    score: 9.5,
    facilities: ["wifi", "spa", "pool", "gym", "parking"],
    type: "resort",
    popular: ["breakfast", "freeCancel", "24hReception"],
    image: "hotel3.jpg"
  },
  {
    id: 4,
    name: "Backpackers Hostel",
    location: "Prague, Czech Republic",
    price: 35,
    stars: 2,
    score: 7.8,
    facilities: ["wifi"],
    type: "hostel",
    popular: [],
    image: "hotel4.jpg"
  }
];


// ================================
// DOM ELEMENTS
// ================================
const hotelList = document.getElementById("hotelList");
const sortSelect = document.getElementById("sortSelect");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

const starChecks = document.querySelectorAll(".starCheck");
const facilityChecks = document.querySelectorAll(".facilityCheck");
const scoreChecks = document.querySelectorAll(".scoreCheck");
const typeChecks = document.querySelectorAll(".typeCheck");
const popularChecks = document.querySelectorAll(".popularCheck");


// ================================
// GUEST SELECTOR
// ================================
const guestSelector = document.getElementById("guestSelector");
const guestDropdown = document.getElementById("guestDropdown");
const guestArrow = document.getElementById("guestArrow");

const adultsCountEl = document.getElementById("adultsCount");
const childrenCountEl = document.getElementById("childrenCount");
const roomsCountEl = document.getElementById("roomsCount");
const guestLabel = document.getElementById("guestLabel");

let adults = 1,
  children = 0,
  rooms = 1;

guestSelector.addEventListener("click", () => {
  guestDropdown.classList.toggle("open");
  guestArrow.style.transform = guestDropdown.classList.contains("open")
    ? "rotate(180deg)"
    : "rotate(0deg)";
});

// Handle + and - buttons
document.querySelectorAll(".plus").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    if (type === "adults") adults++;
    if (type === "children") children++;
    if (type === "rooms") rooms++;

    updateGuestText();
  });
});

document.querySelectorAll(".minus").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;

    if (type === "adults" && adults > 1) adults--;
    if (type === "children" && children > 0) children--;
    if (type === "rooms" && rooms > 1) rooms--;

    updateGuestText();
  });
});

// Update guest label
function updateGuestText() {
  adultsCountEl.textContent = adults;
  childrenCountEl.textContent = children;
  roomsCountEl.textContent = rooms;

  guestLabel.innerHTML = `Guests & Rooms: ${adults} Adult, ${children} Children, ${rooms} Room <span class="arrow" id="guestArrow">&#9662;</span>`;
}


// ================================
// PRICE RANGE
// ================================
priceRange.addEventListener("input", () => {
  priceValue.textContent = `Up to €${priceRange.value}`;
  filterHotels();
});


// ================================
// FILTER LOGIC
// ================================
function filterHotels() {
  let filtered = hotels.filter(hotel => {

    // ========== PRICE ==========
    if (hotel.price > priceRange.value) return false;

    // ========== SEARCH ==========
    if (searchInput.value.trim() !== "") {
      const keyword = searchInput.value.toLowerCase();
      if (!hotel.name.toLowerCase().includes(keyword) &&
          !hotel.location.toLowerCase().includes(keyword)) {
        return false;
      }
    }

    // ========== STAR RATING ==========
    const selectedStars = [...starChecks].filter(ch => ch.checked).map(ch => +ch.value);
    if (selectedStars.length && !selectedStars.includes(hotel.stars)) return false;

    // ========== FACILITIES ==========
    const selectedFacilities = [...facilityChecks].filter(ch => ch.checked).map(ch => ch.value);
    if (selectedFacilities.length) {
      if (!selectedFacilities.every(f => hotel.facilities.includes(f))) return false;
    }

    // ========== REVIEW SCORE ==========
    const selectedScores = [...scoreChecks].filter(ch => ch.checked).map(ch => +ch.value);
    if (selectedScores.length && !selectedScores.some(score => hotel.score >= score)) {
      return false;
    }

    // ========== HOTEL TYPE ==========
    const selectedTypes = [...typeChecks].filter(ch => ch.checked).map(ch => ch.value);
    if (selectedTypes.length && !selectedTypes.includes(hotel.type)) {
      return false;
    }

    // ========== POPULAR FILTERS ==========
    const selectedPopular = [...popularChecks].filter(ch => ch.checked).map(ch => ch.value);
    if (selectedPopular.length) {
      if (!selectedPopular.every(p => hotel.popular.includes(p))) return false;
    }

    return true;
  });

  sortHotels(filtered);
}


// ================================
// SORTING
// ================================
function sortHotels(list) {
  let sorted = [...list];

  switch (sortSelect.value) {
    case "priceLow":
      sorted.sort((a, b) => a.price - b.price);
      break;

    case "priceHigh":
      sorted.sort((a, b) => b.price - a.price);
      break;

    case "stars":
      sorted.sort((a, b) => b.stars - a.stars);
      break;

    case "review":
      sorted.sort((a, b) => b.score - a.score);
      break;
  }

  renderHotels(sorted);
}


// ================================
// RENDER HOTEL CARDS
// ================================







function renderHotels(list) {
  hotelList.innerHTML = "";

  if (list.length === 0) {
    hotelList.innerHTML = `<p style="padding:20px;font-size:18px;">No hotels match your filters.</p>`;
    return;
  }

  list.forEach(hotel => {
    const card = document.createElement("div");
    card.classList.add("hotel-card");

   card.innerHTML = `
  <img src="${hotel.image}" alt="${hotel.name}">
  
  <div class="hotel-info">
    <div>
      <h2>${hotel.name}</h2>
      <p class="location">${hotel.location}</p>
      <p class="guests-info">⭐ ${hotel.stars} Stars</p>
      <p class="facilities">Facilities: ${hotel.facilities.join(", ")}</p>
    </div>
  </div>
  
  <div class="price-box">
    <div>
      <span class="rating-box">${hotel.score}</span>
    </div>
    <h3>€${hotel.price}</h3>
    <button class="btn1" onclick="goToHotelDetails(${hotel.id})">View Deal</button>
  </div>
`;

card.querySelector(".btn1").addEventListener("click", () => { 
  sessionStorage.setItem("selectedHotel", JSON.stringify(hotel));
  window.location.href = "hotel-details.html";  
});



    hotelList.appendChild(card);
  });
}


// ================================
// EVENT LISTENERS
// ================================
searchBtn.addEventListener("click", filterHotels);
searchInput.addEventListener("keyup", filterHotels);

sortSelect.addEventListener("change", filterHotels);

[...starChecks, ...facilityChecks, ...scoreChecks, ...typeChecks, ...popularChecks]
  .forEach(ch => ch.addEventListener("change", filterHotels));


// ================================
// INITIAL LOAD
// ================================
renderHotels(hotels);






//map modal
// Elements
const mapModal = document.getElementById('mapModal');
const mapToggleBtn = document.getElementById('mapToggleBtn');
const closeBtn = mapModal.querySelector('.close');

let mapInitialized = false; // Track if map is already initialized
let map; // Map variable

// Show modal
mapToggleBtn.addEventListener('click', () => {
  mapModal.style.display = 'block';

  // Initialize map only once
  if (!mapInitialized) {
    map = L.map('map').setView([41.3275, 19.8189], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Example marker
    L.marker([41.3275, 19.8189]).addTo(map)
      .bindPopup('Example Hotel')
      .openPopup();

    mapInitialized = true;
  } else {
    // If already initialized, fix size
    map.invalidateSize();
  }
});

// Close modal
closeBtn.addEventListener('click', () => {
  mapModal.style.display = 'none';
});

// Close if click outside modal content
window.addEventListener('click', (e) => {
  if (e.target === mapModal) {
    mapModal.style.display = 'none';
  }
});
