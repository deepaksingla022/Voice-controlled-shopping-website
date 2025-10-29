let card = document.querySelector(".trend");
let card2 = document.getElementById("trendSec");
let about = document.querySelector(".about");
let contact = document.querySelector(".contact");
let cartSection = document.querySelector(".cart");
let addressSection = document.querySelector(".address");
let paymentSection = document.querySelector(".payment");
let navCartBtn = document.getElementById("navCart");
let cartCountEl = document.getElementById("cartCount");

// Simple cart state using localStorage
let cartState = JSON.parse(localStorage.getItem("cc_cart") || "[]");

function saveCart() {
    localStorage.setItem("cc_cart", JSON.stringify(cartState));
    updateCartCount();
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
function currency(amount) {
    return inr.format(amount);
}


console.log(card);
let blog = document.querySelector(".trends");
let mainPage = document.querySelector(".main");

function homes(){
    mainPage.style.display="flex";
    card.style.display="block";
    card2.style.display="block";
    blog.style.display="block";
   about.style.display="none"
   contact.style.display="none";
   cartSection.style.display="none";
   addressSection.style.display="none";
   paymentSection.style.display="none";


    
document.getElementById("blog").style.color="black";
document.getElementById("home").style.color="rgb(2, 173, 173)";
document.getElementById("shop").style.color="black";
document.getElementById("contact").style.color="black";
document.getElementById("about").style.color="black"


}
function shops(){
mainPage.style.display="none";
blog.style.display="none";
about.style.display="none"
card.style.display="block";
card2.style.display="block";
contact.style.display="none";
cartSection.style.display="none";
addressSection.style.display="none";
paymentSection.style.display="none";

 
document.getElementById("blog").style.color="black";
document.getElementById("home").style.color="black";
document.getElementById("shop").style.color="rgb(2, 173, 173)";
document.getElementById("contact").style.color="black";
document.getElementById("about").style.color="black"


}

function blogs(){
    mainPage.style.display="none";
    card.style.display="none";
    card2.style.display="none";
   blog.style.display="block";
   about.style.display="none"
   contact.style.display="none";
   cartSection.style.display="none";
   addressSection.style.display="none";
   paymentSection.style.display="none";
    

document.getElementById("blog").style.color="rgb(2, 173, 173)";
document.getElementById("home").style.color="black";
document.getElementById("shop").style.color="black";
document.getElementById("contact").style.color="black";
document.getElementById("about").style.color="black"

 



}

function abouts(){
    mainPage.style.display="none";
    card.style.display="none";
    card2.style.display="none";
   blog.style.display="none";
   about.style.display="block"
   contact.style.display="none";
   cartSection.style.display="none";
   addressSection.style.display="none";
   paymentSection.style.display="none";

document.getElementById("blog").style.color="black";
document.getElementById("home").style.color="black";
document.getElementById("shop").style.color="black";
document.getElementById("contact").style.color="black";
document.getElementById("about").style.color="rgb(2, 173, 173)"

}

function contacts(){
    mainPage.style.display="none";
    card.style.display="none";
    card2.style.display="none";
   blog.style.display="none";
   about.style.display="none";
   contact.style.display="block"
   cartSection.style.display="none";
   addressSection.style.display="none";
   paymentSection.style.display="none";

document.getElementById("blog").style.color="black";
document.getElementById("home").style.color="black";
document.getElementById("shop").style.color="black";
document.getElementById("contact").style.color="black";
document.getElementById("about").style.color="black"
document.getElementById("contact").style.color="rgb(2, 173, 173)"

}
function signups(){
    mainPage.style.display="none";
    card.style.display="none";
    card2.style.display="none";
   blog.style.display="none";
   about.style.display="none";
   contact.style.display="none"
    window.location.href = "signup.html";

document.getElementById("signup").style.color="rgb(2, 173, 173)"
}

// Product -> Cart wiring
function getProductFromCard(cardEl) {
    // Try to extract a reasonable product model from DOM
    const imgEl = cardEl.querySelector("img");
    const titleEl = cardEl.querySelector(".crdText h2");
    const priceAttr = cardEl.getAttribute('data-price');
    const price = priceAttr ? parseFloat(priceAttr) : 999;
    return {
        id: imgEl ? imgEl.src : Math.random().toString(36).slice(2),
        title: titleEl ? titleEl.textContent.trim() : "Product",
        image: imgEl ? imgEl.src : "",
        price: price,
        quantity: 1
    };
}

function addToCart(product) {
    const existing = cartState.find(p => p.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cartState.push(product);
    }
    saveCart();
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItems");
    if (!container) return;
    container.innerHTML = "";
    let total = 0;
    cartState.forEach((item, idx) => {
        const lineTotal = item.price * item.quantity;
        total += lineTotal;
        const row = document.createElement("div");
        row.className = "cartRow";
        row.innerHTML = `
            <div class="cartRowInner">
                <img src="${item.image}" alt="" width="80">
                <div class="cartInfo">
                    <h3>${item.title}</h3>
                    <p>${currency(item.price)}</p>
                </div>
                <div class="cartQty">
                    <button class="qtyDec" data-idx="${idx}">-</button>
                    <span class="qtyVal">${item.quantity}</span>
                    <button class="qtyInc" data-idx="${idx}">+</button>
                </div>
                <div class="cartLineTotal">${currency(lineTotal)}</div>
                <button class="removeItem" data-idx="${idx}">Remove</button>
            </div>
        `;
        container.appendChild(row);
    });
    const totalEl = document.getElementById("cartTotal");
    if (totalEl) totalEl.textContent = `Total: ${currency(total)}`;
    const paymentTotal = document.getElementById("paymentTotal");
    if (paymentTotal) paymentTotal.textContent = currency(total);

    const paymentSummary = document.getElementById("paymentSummary");
    if (paymentSummary) {
        paymentSummary.innerHTML = "";
        cartState.forEach((item) => {
            const row = document.createElement("div");
            row.className = "payRow";
            row.innerHTML = `
                <div class="payRowInner">
                    <span class="payTitle">${item.title}</span>
                    <span class="payPrice">${currency(item.price)} x ${item.quantity} = ${currency(item.price * item.quantity)}</span>
                </div>
            `;
            paymentSummary.appendChild(row);
        });
    }
}

function showCart() {
    mainPage.style.display = "none";
    card.style.display = "none";
    card2.style.display = "none";
    blog.style.display = "none";
    about.style.display = "none";
    contact.style.display = "none";
    addressSection.style.display = "none";
    paymentSection.style.display = "none";
    cartSection.style.display = "flex";
    renderCart();
}

function updateCartCount(){
    if (!cartCountEl) return;
    const count = cartState.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = String(count);
}

// Event delegation for product cards and buttons
window.addEventListener("DOMContentLoaded", () => {
    // Show INR prices under each product card from data-price
    document.querySelectorAll('.crd').forEach(crd => {
        const priceAttr = crd.getAttribute('data-price');
        if (!priceAttr) return;
        const text = crd.querySelector('.crdText');
        if (!text) return;
        let priceEl = text.querySelector('.price');
        if (!priceEl) {
            priceEl = document.createElement('p');
            priceEl.className = 'price';
            text.appendChild(priceEl);
        }
        priceEl.textContent = currency(parseFloat(priceAttr));
    });
    // Clicking on product image goes to cart with that product
    document.querySelectorAll(".crd img").forEach(img => {
        img.addEventListener("click", (e) => {
            const cardEl = e.target.closest(".crd");
            if (!cardEl) return;
            addToCart(getProductFromCard(cardEl));
            showCart();
        });
    });

    // Add to Cart buttons
    document.querySelectorAll(".crd .crdText button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const cardEl = e.target.closest(".crd");
            if (!cardEl) return;
            addToCart(getProductFromCard(cardEl));
        });
    });

    // Cart controls
    const cartItems = document.getElementById("cartItems");
    if (cartItems) {
        cartItems.addEventListener("click", (e) => {
            const inc = e.target.closest(".qtyInc");
            const dec = e.target.closest(".qtyDec");
            const rem = e.target.closest(".removeItem");
            if (inc) {
                const idx = parseInt(inc.getAttribute("data-idx"), 10);
                cartState[idx].quantity += 1;
                saveCart();
                renderCart();
            } else if (dec) {
                const idx = parseInt(dec.getAttribute("data-idx"), 10);
                cartState[idx].quantity = Math.max(1, cartState[idx].quantity - 1);
                saveCart();
                renderCart();
            } else if (rem) {
                const idx = parseInt(rem.getAttribute("data-idx"), 10);
                cartState.splice(idx, 1);
                saveCart();
                renderCart();
            }
        });
    }

    if (navCartBtn) {
        navCartBtn.addEventListener("click", () => {
            showCart();
        });
    }

    updateCartCount();

    const proceedToAddress = document.getElementById("proceedToAddress");
    if (proceedToAddress) {
        proceedToAddress.addEventListener("click", () => {
            cartSection.style.display = "none";
            addressSection.style.display = "flex";
        });
    }

    const continueShopping = document.getElementById("continueShopping");
    if (continueShopping) {
        continueShopping.addEventListener("click", () => {
            shops();
        });
    }

    const backToCart = document.getElementById("backToCart");
    if (backToCart) {
        backToCart.addEventListener("click", () => {
            addressSection.style.display = "none";
            showCart();
        });
    }

    const toPayment = document.getElementById("toPayment");
    if (toPayment) {
        toPayment.addEventListener("click", () => {
            // Basic validation
            const name = document.getElementById("addr_name").value.trim();
            const email = document.getElementById("addr_email").value.trim();
            const phone = document.getElementById("addr_phone").value.trim();
            const line1 = document.getElementById("addr_line1").value.trim();
            const city = document.getElementById("addr_city").value.trim();
            const zip = document.getElementById("addr_zip").value.trim();
            if (!name || !email || !phone || !line1 || !city || !zip) {
                alert("Please fill all required address fields.");
                return;
            }
            localStorage.setItem("cc_address", JSON.stringify({ name, email, phone, line1, city, zip }));
            addressSection.style.display = "none";
            paymentSection.style.display = "flex";
            renderCart();
        });
    }

    const backToAddress = document.getElementById("backToAddress");
    if (backToAddress) {
        backToAddress.addEventListener("click", () => {
            paymentSection.style.display = "none";
            addressSection.style.display = "flex";
        });
    }

    const payNow = document.getElementById("payNow");
    if (payNow) {
        payNow.addEventListener("click", () => {
            alert("Payment processed (demo). Thank you!");
            cartState = [];
            saveCart();
            homes();
        });
    }

    // Render cart on load if there are items
    if (cartState.length > 0) {
        renderCart();
    }
});