import { useEffect, useRef } from "react";

const PayPalButton = ({ amount }) => {
  const paypalRef = useRef();

  useEffect(() => {
    const clientId = "ATS-_tBW278IH_0JXylik53D--c7dBDZqzqb0p9ow-i1cLO2QEzKgQCEILYJusUst6H3P-O3Ia1Yyc-f";

    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
    script.async = true;
    script.onload = () => {
      if (window.paypal) {
        window.paypal
          .Buttons({
            style: {
              layout: "vertical",
              color: "gold",
              shape: "rect",
              label: "paypal",
            },
            createOrder: (data, actions) => {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      value: amount.toString(), // Dynamically set the amount based on cart total
                    },
                    payee: {
                      email_address: "shamilajoma@gmail.com", // Your PayPal email
                    },
                  },
                ],
              });
            },
            onApprove: async (data, actions) => {
              const details = await actions.order.capture();
              alert(`✅ Payment successful! Thank you, ${details.payer.name.given_name}.`);
            },
            onError: (err) => {
              console.error("PayPal Error:", err);
              alert("Payment failed. Please try again.");
            },
          })
          .render(paypalRef.current);
      } else {
        console.error("❌ PayPal SDK not available");
      }
    };

    document.body.appendChild(script);
  }, [amount]);

  return <div className="mt-6" ref={paypalRef}></div>;
};

export default PayPalButton;

