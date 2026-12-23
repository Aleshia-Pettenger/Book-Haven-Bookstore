var cart = [];

var savedCart = sessionStorage.getItem("cartItems");

if (savedCart) {
    cart = JSON.parse(savedCart);
}

var products = document.querySelectorAll(".product");

for (var i = 0; i < products.length; i++) {

    var cartButton = products[i].querySelector(".cart-button");
    var trashIcon = products[i].querySelector(".trash-icon");

    cartButton.onclick = function() {

        this.style.display = "none";
        this.parentElement.querySelector(".trash-icon").style.display = "inline-block";

        var product = this.parentElement;
        var productName = product.querySelector("p").textContent;

        cart.push(productName);

        sessionStorage.setItem("cartItems", JSON.stringify(cart));

        updateCart();

        alert("Item added to cart");
    };

    trashIcon.onclick = function() {

        this.style.display = "none";
        this.parentElement.querySelector(".cart-button").style.display = "inline-block";

        alert("Item removed from cart");
    };

}


function updateCart() {

    var cartItems = document.querySelector("#cartItems");

    cartItems.innerHTML = "";

    for (var i = 0; i < cart.length; i++) {

        var item = document.createElement("p");

        item.textContent = cart[i];

        cartItems.appendChild(item);
    }
}

var clearCartButton = document.querySelector("#clearCartButton");

if (clearCartButton) {

    clearCartButton.onclick = function() {

        cart = [];

        sessionStorage.removeItem("cartItems");

        updateCart();

        for (var i = 0; i < products.length; i++) {

            products[i].querySelector(".cart-button").style.display = "inline-block";
            products[i].querySelector(".trash-icon").style.display = "none";

        }

        alert("Cart cleared");

    };

}

var processOrderButton = document.querySelector("#processOrderButton");

if (processOrderButton) {

    processOrderButton.onclick = function() {
        alert("Thank you for your order!");
    };

}

var viewCartButton = document.querySelector(".view-cart-button");
var cartModal = document.querySelector("#cartModal");
var closeCart = document.querySelector(".close-cart");

if (viewCartButton) {

    viewCartButton.onclick = function() {
        cartModal.style.display = "block";
    };

}

if (closeCart) {

    closeCart.onclick = function() {
        cartModal.style.display = "none";
    };

}


var subscribeButton = document.querySelector(".subscribe-button");

if (subscribeButton) {

    subscribeButton.onclick = function() {
        alert("Thank you for subscribing!");
    };

}


var submitButton = document.querySelector(".submit-button");

if (submitButton) {
    submitButton.onclick = function() {

        var contactForm = {
            name: document.querySelector("#name").value,
            email: document.querySelector("#email").value,
            commentType: document.querySelector("#commenttype").value,
            comment: document.querySelector("#comment").value
        };

        sessionStorage.setItem("contactForm", JSON.stringify(contactForm));

        alert("Thank you for your message!");
    };
}