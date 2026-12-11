
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. DARK MODE
    // =================================

    const themeButton = document.getElementById("theme-toggle");

    if (themeButton) {

        const savedTheme = localStorage.getItem("sweetSalsabilTheme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
        }

        function updateTheme() {
            themeButton.textContent =
                document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
        }

        updateTheme();

        themeButton.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const theme = document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

            localStorage.setItem("sweetSalsabilTheme", theme);
            updateTheme();
        });
    }


    // =================================
    // 2. FOOTER YEAR
    // =================================

    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            "© " + new Date().getFullYear() +
            " Sweet Salsabil. All Rights Reserved.";
    }


    // =================================
    // 3. CREATE ORDER WINDOW
    // =================================

    const modal = document.createElement("div");

    modal.id = "order-modal";
    modal.className = "order-modal";

    modal.innerHTML = `
        <div class="order-box">

            <button type="button" class="close-order"
                aria-label="Close">&times;</button>

            <div id="order-content">

                <h2>Sweet Salsabil</h2>
                <p class="order-subtitle">Place Your Order 💗</p>

                <form id="order-form">

                    <label for="customer-name">Full Name</label>
                    <input
                        type="text"
                        id="customer-name"
                        placeholder="Enter your full name"
                        required
                        maxlength="60">

                    <label for="customer-phone">Phone Number</label>
                    <input
                        type="tel"
                        id="customer-phone"
                        placeholder="05 / 06 / 07..."
                        pattern="0[567][0-9]{8}"
                        title="Enter a valid 10-digit Algerian phone number"
                        required>

                    <label for="selected-product">Selected Product</label>
                    <input
                        type="text"
                        id="selected-product"
                        readonly>

                    <label for="order-quantity">Quantity</label>
                    <input
                        type="number"
                        id="order-quantity"
                        min="1"
                        max="50"
                        value="1"
                        required>

                    <label for="delivery-date">Delivery Date</label>
                    <input
                        type="date"
                        id="delivery-date"
                        required>

                    <label for="order-details">Additional Details</label>
                    <textarea
                        id="order-details"
                        rows="3"
                        maxlength="500"
                        placeholder="Write your preferences here..."></textarea>

                    <button type="submit" class="submit-order">
                        Confirm Order
                    </button>

                </form>

            </div>

            <div id="order-success" hidden>
                <div class="success-icon">💗</div>
                <h2>Thank You!</h2>
                <p>Your order details have been recorded in this demo.</p>
                <div id="order-summary"></div>
                <button type="button" id="finish-order">
                    Close
                </button>
            </div>

        </div>
    `;

    document.body.appendChild(modal);


    // =================================
    // 4. ADD COMMANDER BUTTONS
    // =================================

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(function (card) {

        const productTitle = card.querySelector("h3");

        if (!productTitle) return;

        const orderButton = document.createElement("button");

        orderButton.type = "button";
        orderButton.className = "commander-btn";
        orderButton.textContent = "Commander";

        card.appendChild(orderButton);

        orderButton.addEventListener("click", function () {

            document.getElementById("order-form").reset();

            document.getElementById("selected-product").value =
                productTitle.textContent.trim();

            document.getElementById("order-quantity").value = 1;

            document.getElementById("order-content").hidden = false;
            document.getElementById("order-success").hidden = true;

            modal.classList.add("active");

        });

    });


    // =================================
    // 5. SET MINIMUM DELIVERY DATE
    // =================================

    const dateInput = document.getElementById("delivery-date");

    const today = new Date();
    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dateInput.min = localDate;


    // =================================
    // 6. CLOSE ORDER WINDOW
    // =================================

    function closeOrder() {
        modal.classList.remove("active");
    }

    document.querySelector(".close-order").addEventListener(
        "click", closeOrder
    );

    document.getElementById("finish-order").addEventListener(
        "click", closeOrder
    );

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeOrder();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeOrder();
        }
    });


    // =================================
    // 7. CONFIRM ORDER
    // =================================

    const orderForm = document.getElementById("order-form");

    orderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            return;
        }

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const product = document.getElementById("selected-product").value;
        const quantity = document.getElementById("order-quantity").value;
        const date = document.getElementById("delivery-date").value;
        const details = document.getElementById("order-details").value.trim();

        const summary = document.getElementById("order-summary");

        summary.textContent =
            "Name: " + name +
            " | Phone: " + phone +
            " | Product: " + product +
            " | Quantity: " + quantity +
            " | Delivery: " + date +
            (details ? " | Details: " + details : "");

        document.getElementById("order-content").hidden = true;
        document.getElementById("order-success").hidden = false;

    });


    // =================================
    // 8. WEBSITE MESSAGE
    // =================================

    console.log("Welcome to Sweet Salsabil!");
    console.log("Order system loaded successfully.");

});

