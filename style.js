// ================= MENU MOBILE =================
// Alterna a visibilidade do menu em telas pequenas
const menuToggle = document.getElementById("menuToggle");
const navList = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
    navList.style.display =
        navList.style.display === "flex" ? "none" : "flex";
});

// ================= CARRINHO =================
// Simulação simples de carrinho de compras
let cartCount = 0;

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
}
