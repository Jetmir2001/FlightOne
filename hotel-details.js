const hamburger = document.querySelector(".hamburger");
  const navbar = document.querySelector(".navbar");

  hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });











document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     LOAD SELECTED HOTEL
  ========================= */

  const hotelData = sessionStorage.getItem("selectedHotel");
  if (!hotelData) {
    alert("No hotel selected. Please choose a hotel first.");
    return; // IMPORTANT: do NOT redirect while testing
  }

  const hotel = JSON.parse(hotelData);

  /* =========================
     LOAD SEARCH DATES & NIGHTS
  ========================= */

  const hotelSearch = JSON.parse(sessionStorage.getItem("hotelSearch"));
  let nights = 1;

  if (hotelSearch?.checkIn && hotelSearch?.checkOut) {
    const inDate = new Date(hotelSearch.checkIn);
    const outDate = new Date(hotelSearch.checkOut);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    nights = diff > 0 ? diff : 1;
  }

  /* =========================
     POPULATE HOTEL INFO
  ========================= */

  document.getElementById("hotel-name").textContent = hotel.name || "";
  document.getElementById("hotel-location").textContent = hotel.location || "";
  document.querySelector(".stars").textContent = `⭐ ${hotel.stars || 0} Stars`;

  if (Array.isArray(hotel.facilities)) {
    document.querySelector(".facilities").innerHTML =
      `<strong>Facilities:</strong> ${hotel.facilities.join(", ")}`;
  }

  /* =========================
     NAVBAR TOGGLE
  ========================= */

  const hamburger = document.querySelector(".hamburger");
  const navbar = document.querySelector(".navbar");

  if (hamburger && navbar) {
    hamburger.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }

  /* =========================
     IMAGE THUMBNAILS
  ========================= */

  const mainImg = document.getElementById("main-img");
  document.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
    });
  });

  /* =========================
     ROOM SELECTION & PRICING
  ========================= */

  const selectedRoomEl = document.getElementById("selected-room");
  const roomPriceEl = document.getElementById("total-price");
  const grandTotalEl = document.getElementById("grand-total");

  let selectedRoom = null;
  let roomPrice = 0;

  document.querySelectorAll(".select-room").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      selectedRoom = btn.dataset.room;
      roomPrice = Number(btn.dataset.price);

      if (!roomPrice || roomPrice <= 0) {
        alert("Invalid room price");
        return;
      }

      const total = roomPrice * nights;

      selectedRoomEl.textContent =
        `Room: ${selectedRoom} (${nights} night${nights > 1 ? "s" : ""})`;

      roomPriceEl.textContent = `$${roomPrice.toFixed(2)} / night`;
      grandTotalEl.textContent = `$${total.toFixed(2)}`;
    });
  });

  /* =========================
     SHOW MORE REVIEWS
  ========================= */

  const showMoreBtn = document.querySelector(".show-more-reviews");
  if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
      document.querySelectorAll(".hidden-review").forEach(r => {
        r.style.display = "block";
      });
      showMoreBtn.style.display = "none";
    });
  }

  /* =========================
     PAYMENT CARD PREVIEW
  ========================= */

  const numberInput = document.getElementById("cardNumber");
  const nameInput = document.getElementById("cardName");
  const expiryInput = document.getElementById("expiry");
  const cvvInput = document.getElementById("cvv");

  const previewNumber = document.getElementById("previewNumber");
  const previewName = document.getElementById("previewName");
  const previewExpiry = document.getElementById("previewExpiry");
  const previewBrand = document.getElementById("previewBrand");

  // CARD NUMBER
  numberInput.addEventListener("input", () => {
    let v = numberInput.value.replace(/\D/g, "").slice(0, 16);
    numberInput.value = v.replace(/(.{4})/g, "$1 ").trim();
    previewNumber.textContent = numberInput.value || "•••• •••• •••• ••••";

    if (v.startsWith("4")) previewBrand.textContent = "VISA";
    else if (v.startsWith("5")) previewBrand.textContent = "MASTERCARD";
    else if (v.startsWith("3")) previewBrand.textContent = "AMEX";
    else previewBrand.textContent = "CARD";
  });

  // NAME
  nameInput.addEventListener("input", () => {
    previewName.textContent = nameInput.value || "CARDHOLDER NAME";
  });

  // EXPIRY
  expiryInput.addEventListener("input", () => {
    let v = expiryInput.value.replace(/\D/g, "").slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    expiryInput.value = v;
    previewExpiry.textContent = v || "MM/YY";
  });

  /* =========================
     PAYMENT SUBMIT
  ========================= */

  document.getElementById("paymentForm").addEventListener("submit", e => {
    e.preventDefault();

    if (!selectedRoom) {
      alert("Please select a room first");
      return;
    }

    if (numberInput.value.length < 19 || cvvInput.value.length < 3) {
      alert("Invalid card details");
      return;
    }

    document.getElementById("loading").style.display = "flex";

    setTimeout(() => {
      document.getElementById("loading").style.display = "none";
      document.getElementById("success").style.display = "flex";
    }, 2000);
  });

});
