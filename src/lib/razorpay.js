export const initializeRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

export const handlePayment = async (amount, cart, onSuccess) => {
  const res = await initializeRazorpay();

  if (!res) {
    alert("Razorpay SDK failed to load. Are you online?");
    return;
  }

  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_placeholder",
    amount: amount * 100, // Amount in paise
    currency: "INR",
    name: "AuraStore",
    description: "Thank you for shopping with us!",
    image: "https://example.com/your_logo",
    handler: function (response) {
      // payment_id: response.razorpay_payment_id
      // order_id: response.razorpay_order_id
      // signature: response.razorpay_signature
      onSuccess(response);
    },
    prefill: {
      name: "Guest User",
      email: "guest@example.com",
      contact: "9999999999",
    },
    notes: {
      address: "Razorpay Corporate Office",
    },
    theme: {
      color: "#8B5CF6",
    },
  };

  const paymentObject = new window.Razorpay(options);
  paymentObject.open();
};
