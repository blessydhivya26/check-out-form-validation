document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkoutForm");
  const discountBtn = document.getElementById("applyDiscount");
  const discountInput = document.getElementById("discountCode");
  const discountMsg = document.getElementById("discountMessage");
  const totalField = document.getElementById("total");

  let originalTotal = parseFloat(totalField.value);
  let discountApplied = false;

  // Apply discount
  discountBtn.addEventListener("click", () => {
    const code = discountInput.value.trim().toUpperCase();

    if (code === "SAVE10" && !discountApplied) {
      const discounted = originalTotal * 0.9;
      totalField.value = discounted.toFixed(2);
      discountMsg.textContent = "✅ Discount applied! 10% off.";
      discountMsg.style.color = "green";
      discountApplied = true;
    } else if (discountApplied) {
      discountMsg.textContent = "⚠️ Discount already applied!";
      discountMsg.style.color = "orange";
    } else {
      discountMsg.textContent = "❌ Invalid discount code!";
      discountMsg.style.color = "red";
    }
  });

  // Form validation
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const card = document.getElementById("card").value.trim();

    if (!name || !email || !address || !card) {
      alert("Please fill in all fields.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Credit card validation (16 digits)
    if (!/^\d{16}$/.test(card)) {
      alert("Please enter a valid 16-digit card number.");
      return;
    }

    alert("✅ Order placed successfully!");
    form.reset();
    totalField.value = originalTotal;
    discountMsg.textContent = "";
    discountApplied = false;
  });
});
