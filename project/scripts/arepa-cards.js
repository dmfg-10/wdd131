
/* ---------- AREPAS ARRAY ---------- */

const arepas = [
    {
        arepaName: "Basic Arepa",
        price: 1.50,
        description: "A simple arepa made with cornmeal, water, and salt. Perfect for any meal.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwg46MRY4aPUJEzAly7Qa3MHUxZC7lSJe_I14n_YQytw&s=10"
    },

    {
        arepaName: "Cheese Arepa",
        price: 3.00,
        description: "A delicious arepa filled with melted cheese. A favorite among cheese lovers.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUfZIMSbsBfggIA6-6wPo1QYMxiwko_v1NmcYL6xjMcQ&s=10"
    },

    {
        arepaName: "Meat Arepa",
        price: 5.00,
        description: "A hearty arepa filled with seasoned meat. A satisfying choice for meat lovers.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7dBmFL7tdpFfD92NQnnlfXYZmehDvZrVxZ7EopJSwlg&s=10"
    },

    {
        arepaName: "Chicken Arepa",
        price: 5.00,
        description: "A flavorful arepa filled with grilled chicken. A great option for chicken lovers.",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4w2psH_PxdIIDpttGRkCGpt4vJUEcSpCyv8mWTwC_eg&s=10"
    },

    {
        arepaName: "All Arepa",
        price: 10.00,
        description: "A combination of all our delicious arepas. A perfect option for those who want to try different flavors.",
        imageUrl: "https://www.elespectador.com/wp-content/uploads/elespectador/ZVT27NKSWFGLDCRYQ4KVQ2ZHMU.jpg"
    }
];


/* ---------- SELECT ELEMENTS ---------- */

const arepasContainer = document.querySelector("#arepas-container");
const cartContainer = document.querySelector("#cart-container");
const cartTotal = document.querySelector("#cart-total");
const buyButton = document.querySelector("#buy-button");


/* ---------- SHOPPING CART ---------- */

// Recover previous cart or create an empty one
let cart = JSON.parse(localStorage.getItem("arepasCart")) || [];


/* ---------- CREATE AREPA CARDS ---------- */

function createArepasCard(arepa, index) {

    const card = document.createElement("section");

    const name = document.createElement("h2");
    const price = document.createElement("p");
    const description = document.createElement("p");
    const image = document.createElement("img");
    const button = document.createElement("button");

    name.textContent = arepa.arepaName;
    price.textContent = `Price: $${arepa.price.toFixed(2)}`;
    description.textContent = arepa.description;

    image.setAttribute("src", arepa.imageUrl);
    image.setAttribute("alt", arepa.arepaName);
    image.setAttribute("loading", "lazy");

    button.textContent = "ADD TO CART";
    button.setAttribute("type", "button");

    // Add selected arepa to cart
    button.addEventListener("click", () => {
        addToCart(index);
    });

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(description);
    card.appendChild(image);
    card.appendChild(button);

    return card;
}


/* ---------- DISPLAY AREPAS ---------- */

function displayArepas(arepaList) {

    arepasContainer.replaceChildren();

    arepaList.forEach((arepa, index) => {
        const card = createArepasCard(arepa, index);
        arepasContainer.appendChild(card);
    });
}


/* ---------- ADD TO CART ---------- */

function addToCart(index) {

    const selectedArepa = arepas[index];

    // Check if the arepa already exists in cart
    const existingArepa = cart.find(
        (item) => item.arepaName === selectedArepa.arepaName
    );

    if (existingArepa) {
        existingArepa.quantity++;
    } else {
        cart.push({
            arepaName: selectedArepa.arepaName,
            price: selectedArepa.price,
            quantity: 1
        });
    }

    // Save cart
    localStorage.setItem("arepasCart", JSON.stringify(cart));

    displayCart();
}


/* ---------- DISPLAY CART ---------- */

function displayCart() {

    cartContainer.replaceChildren();

    let total = 0;

    if (cart.length === 0) {
        cartContainer.textContent = "Your cart is empty.";
    }

    cart.forEach((item, index) => {

        const product = document.createElement("div");
        const productInfo = document.createElement("p");
        const removeButton = document.createElement("button");

        const subtotal = item.price * item.quantity;

        total += subtotal;

        // Product information
        productInfo.textContent =
            `${item.arepaName} - $${item.price.toFixed(2)} x ${item.quantity} = $${subtotal.toFixed(2)}`;

        // REMOVE button
        removeButton.textContent = "REMOVE";
        removeButton.setAttribute("type", "button");

        removeButton.addEventListener("click", () => {
            removeFromCart(index);
        });

        // Add elements to product container
        product.appendChild(productInfo);
        product.appendChild(removeButton);

        cartContainer.appendChild(product);
    });

    // Update total
    cartTotal.textContent = total.toFixed(2);
}


/* ---------- REMOVE FROM CART ---------- */

function removeFromCart(index) {

    // Remove selected product
    cart.splice(index, 1);

    // Save updated cart
    localStorage.setItem("arepasCart", JSON.stringify(cart));

    // Update cart display
    displayCart();
}

/* ---------- BUY BUTTON ---------- */

buyButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Add some arepas first.");
    } else {
        window.location.href = "order.html";
    }

});


/* ---------- INITIALIZE PAGE ---------- */

displayArepas(arepas);
displayCart();
