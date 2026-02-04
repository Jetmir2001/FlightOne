
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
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



 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 // ================= ELEMENTS =================
const outboundContainer = document.getElementById("outboundFlights");
const returnContainer = document.getElementById("returnFlights");
const applyBtn = document.getElementById("applyFilters");
const sortSelect = document.getElementById("sortSelect");

let selectedStops = [], selectedDepTimes = [], selectedArrTimes = [];
const airlineFilters = Array.from(document.querySelectorAll(".airline-filter"));
const baggageFilters = Array.from(document.querySelectorAll(".baggage-filter"));
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");

// ================= SEARCH DATA =================
let searchData = JSON.parse(sessionStorage.getItem("searchData"));
if (!searchData) {
  // fallback demo data if user opens results.html directly
  searchData = {
    from: "NYC",
    to: "LON",
    departure: "2026-01-20",
    return: null
  };
}

document.getElementById("results-title").textContent = 
  `Flights from ${searchData.from} to ${searchData.to} on ${searchData.departure}` +
  (searchData.return ? ` returning on ${searchData.return}` : '');

// ================= MOCK FLIGHTS =================
let outboundFlights = [
  {
    airline: "Qatar Airways", flightNo: "QR123", from: searchData.from, to: searchData.to,
    dep: "08:00", arr: "10:00", duration: "2h", stops: "Direct",
    baggage: ["Carry-on","Checked"], price: 120, logo: "https://upload.wikimedia.org/wikipedia/en/f/f6/Qatar_Airways_Logo.svg",
    segments: [{ from: searchData.from, to: searchData.to, dep: "08:00", arr: "10:00" }]
  },
  {
    airline: "Emirates", flightNo: "EK456", from: searchData.from, to: searchData.to,
    dep: "09:30", arr: "11:45", duration: "2h 15m", stops: "Direct",
    baggage: ["Carry-on"], price: 140, logo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Emirates_logo.svg",
    segments: [{ from: searchData.from, to: searchData.to, dep: "09:30", arr: "11:45" }]
  },
  {
    airline: "Lufthansa", flightNo: "LH210", from: searchData.from, to: searchData.to,
    dep: "12:00", arr: "14:20", duration: "2h 20m", stops: "1 Stop",
    baggage: ["Carry-on","Checked"], price: 115, logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/Lufthansa_Logo.svg",
    segments: [{ from: searchData.from, to: searchData.to, dep: "12:00", arr: "14:20" }]
  }
];

let returnFlights = searchData.return ? [
  {
    airline: "Qatar Airways", flightNo: "QR124", from: searchData.to, to: searchData.from,
    dep: "15:00", arr: "17:00", duration: "2h", stops: "Direct",
    baggage: ["Carry-on","Checked"], price: 125,
    logo: "https://upload.wikimedia.org/wikipedia/en/f/f6/Qatar_Airways_Logo.svg",
    segments: [{ from: searchData.to, to: searchData.from, dep: "15:00", arr: "17:00" }]
  },
  {
    airline: "Emirates", flightNo: "EK457", from: searchData.to, to: searchData.from,
    dep: "16:30", arr: "18:45", duration: "2h 15m", stops: "Direct",
    baggage: ["Carry-on"], price: 145,
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Emirates_logo.svg",
    segments: [{ from: searchData.to, to: searchData.from, dep: "16:30", arr: "18:45" }]
  }
] : [];

// ================= HELPERS =================
function durationToMinutes(dur) {
  const match = dur.match(/(\d+)h\s*(\d+)?m?/);
  if (!match) return 0;
  const hours = parseInt(match[1]) || 0;
  const mins = parseInt(match[2]) || 0;
  return hours * 60 + mins;
}

function setupPills(pillContainer, selectedArray) {
  const buttons = pillContainer.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("selected");
      const idx = selectedArray.indexOf(btn.dataset.value);
      if (btn.classList.contains("selected") && idx === -1) selectedArray.push(btn.dataset.value);
      else if (!btn.classList.contains("selected") && idx > -1) selectedArray.splice(idx, 1);
    });
  });
}

setupPills(document.getElementById("stopPills"), selectedStops);
setupPills(document.getElementById("depPills"), selectedDepTimes);
setupPills(document.getElementById("arrPills"), selectedArrTimes);

// ================= RENDER FLIGHTS =================
function renderFlights(container, flights) {
  container.innerHTML = "";
  if (flights.length === 0) {
    container.innerHTML = `<div class="no-flights"><p>No flights found.</p></div>`;
    return;
  }
  flights.forEach(f => {
    const card = document.createElement("div");
    card.classList.add("flight-card");

    const segmentsHTML = f.segments.map(s => `
      <div class="segment">
        <div class="time-block"><span class="time">${s.dep}</span><span class="airport">${s.from}</span></div>
        <div class="stops-line"></div>
        <div class="time-block"><span class="time">${s.arr}</span><span class="airport">${s.to}</span></div>
      </div>`).join("");

    const baggageHTML = f.baggage.join(", ");

    card.innerHTML = `
      <div class="flight-left">
        ${segmentsHTML}
        <div class="flight-info">
          <span><strong>${f.airline} ${f.flightNo}</strong></span>
          <span>${f.duration} | ${f.stops}</span>
          <span>Baggage: ${baggageHTML}</span>
        </div>
      </div>
      <div class="flight-right">
        <div class="price">€${f.price}</div>
        <button class="book-btn">Book Now</button>
      </div>
    `;

    card.querySelector(".book-btn").addEventListener("click", () => {
      sessionStorage.setItem("selectedOutbound", JSON.stringify(f));
      window.location.href = "booking.html";
    });

    container.appendChild(card);
  });
}

// ================= FILTERS & SORT =================
function applyFilters() {
  const selectedAirlines = airlineFilters.filter(cb => cb.checked).map(cb => cb.value);
  const selectedBaggage = baggageFilters.filter(cb => cb.checked).map(cb => cb.value);
  const minPrice = parseFloat(minPriceInput.value) || 0;
  const maxPrice = parseFloat(maxPriceInput.value) || Infinity;
  const sort = sortSelect.value;

  function filterFlights(arr) {
    return arr.filter(f => {
      const depHour = parseInt(f.dep.split(":")[0]);
      const depCat = depHour < 12 ? "Morning" : (depHour < 18 ? "Afternoon" : "Evening");
      const arrHour = parseInt(f.arr.split(":")[0]);
      const arrCat = arrHour < 12 ? "Morning" : (arrHour < 18 ? "Afternoon" : "Evening");
      return (selectedStops.length === 0 || selectedStops.includes(f.stops)) &&
             (selectedAirlines.length === 0 || selectedAirlines.includes(f.airline)) &&
             (selectedDepTimes.length === 0 || selectedDepTimes.includes(depCat)) &&
             (selectedArrTimes.length === 0 || selectedArrTimes.includes(arrCat)) &&
             (selectedBaggage.length === 0 || f.baggage.some(b => selectedBaggage.includes(b))) &&
             (f.price >= minPrice && f.price <= maxPrice);
    }).sort((a,b) => 
      sort === "price" ? a.price - b.price :
      sort === "duration" ? durationToMinutes(a.duration) - durationToMinutes(b.duration) :
      parseInt(a.dep.split(":")[0]) - parseInt(b.dep.split(":")[0])
    );
  }

  renderFlights(outboundContainer, filterFlights(outboundFlights));
  renderFlights(returnContainer, filterFlights(returnFlights));
}

// ================= EVENTS =================
applyBtn.addEventListener("click", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// ================= INITIAL RENDER =================
renderFlights(outboundContainer, outboundFlights);
renderFlights(returnContainer, returnFlights);

// ================= LOADING OVERLAY =================
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) loader.classList.remove("show");
});
