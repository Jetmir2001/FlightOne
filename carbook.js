 document.addEventListener("DOMContentLoaded", () => {

  // Load selected car
  const car = JSON.parse(sessionStorage.getItem("selectedCar")) || {
    name: "Opel Corsa",
    type: "Economy Elite",
    transmission: "Manual",
    fuel: "Gasoline",
    seats: 5,
    doors: 5,
    luggage: "1 bag",
    ac: true,
    brand: "Opel",
    price: 232.14,
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Opel_Corsa_e.JPG"
  };

  // Fill UI
  document.getElementById("carName").textContent = car.name;
  document.getElementById("carImage").src = car.image;

  document.getElementById("carSpecs").textContent =
    `${car.type} | ${car.transmission} | ${car.fuel}`;

  let badgeHTML = `
    <span>${car.seats} Seats</span>
    <span>${car.doors} Doors</span>
    <span>${car.luggage}</span>
    <span>${car.brand}</span>
    ${car.ac ? "<span>AC</span>" : ""}
  `;
  document.getElementById("carBadges").innerHTML = badgeHTML;

  // Prices
  let rental = car.price;
  let insurance = 0;
  let extras = 0;

  const updateTotal = () => {
    document.getElementById("rentalPrice").textContent = rental.toFixed(2);
    document.getElementById("insurancePrice").textContent = insurance.toFixed(2);
    document.getElementById("extrasPrice").textContent = extras.toFixed(2);
    document.getElementById("totalPrice").textContent =
      (rental + insurance + extras).toFixed(2);
  };

  updateTotal();

  // Extras selection
  document.querySelectorAll(".extra").forEach(box => {
    box.addEventListener("change", () => {
      extras = [...document.querySelectorAll(".extra:checked")]
        .reduce((sum, x) => sum + Number(x.dataset.price), 0);
      updateTotal();
    });
  });

  // Insurance selection
  document.querySelectorAll("input[name=insurance]").forEach(radio => {
    radio.addEventListener("change", () => {
      insurance = Number(radio.dataset.price);
      updateTotal();
    });
  });

  // Payment modal
  const modal = document.getElementById("paymentModal");

  document.getElementById("bookNow").onclick = () => {
    modal.style.display = "flex";
  };

  document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
  };

  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };

});
