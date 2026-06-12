// Sélection des éléments
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");

// Fonction pour calculer le prix total
function updateTotal() {
  let total = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const quantity = parseInt(
      card.querySelector(".quantity").textContent
    );

    const price = parseInt(
      card.querySelector(".unit-price").textContent
    );

    total += quantity * price;
  });

  document.querySelector(".total").textContent = total + " $";
}

// Bouton +
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;

    let quantity = parseInt(quantitySpan.textContent);
    quantity++;

    quantitySpan.textContent = quantity;

    updateTotal();
  });
});

// Bouton -
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;

    let quantity = parseInt(quantitySpan.textContent);

    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
    }

    updateTotal();
  });
});

// Suppression d'un produit
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();

    updateTotal();
  });
});

// Like (cœur rouge/noir)
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.style.color === "red") {
      btn.style.color = "black";
    } else {
      btn.style.color = "red";
    }
  });
});

// Initialisation du total
updateTotal();