let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || 0;

// Initial load
updateCartCount();
updateWishlistCount();
renderCart();

// Add to Cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    renderCart();

    alert(name + " added to cart!");
}

// Wishlist
function addWishlist() {

    wishlist++;

    localStorage.setItem("wishlist", wishlist);

    updateWishlistCount();

}

// Update Cart Count
function updateCartCount() {

    document.getElementById("cartCount").innerText = cart.length;

}

// Update Wishlist Count
function updateWishlistCount() {

    document.getElementById("wishlistCount").innerText = wishlist;

}

// Open / Close Cart
function toggleCart() {

    document
        .getElementById("cartPanel")
        .classList
        .toggle("active");

}

// Render Cart
function renderCart() {

    let cartItems = document.getElementById("cartItems");

    let total = 0;

    cartItems.innerHTML = "";

    if(cart.length === 0){

        cartItems.innerHTML =
        "<p>Your cart is empty.</p>";

        document.getElementById("totalPrice")
        .innerText = "Total: ₹0";

        return;
    }

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `
        <div class="cart-item">

            <h4>${item.name}</h4>

            <p>₹${item.price}</p>

            <button onclick="removeItem(${index})">
            Remove
            </button>

        </div>
        `;
    });

    document.getElementById("totalPrice")
    .innerText = "Total: ₹" + total;
}

// Remove Item
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();
    renderCart();
}

// Search Function
const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", ()=>{

    let value =
    searchInput.value.toLowerCase();

    let cards =
    document.querySelectorAll(".product-card");

    cards.forEach(card=>{

        let title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});