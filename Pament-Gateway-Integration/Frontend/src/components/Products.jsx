

import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "BMW M4 Competition",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Mercedes AMG GT",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Audi R8",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Porsche 911",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Lamborghini Huracan",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Ferrari 488",
    price: 500,
    image:
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "Ford Mustang",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "Chevrolet Corvette",
    price: 275,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
  },
];

const checkoutHandler = async (amount) => {
  try {
    // --------------------------------
    // 1. Get Razorpay public key
    // --------------------------------

    const { data: keyData } = await axios.get("/api/v1/getKey");

    const { key } = keyData;

    console.log("Razorpay Key:", key);

    // --------------------------------
    // 2. Create order from backend
    // --------------------------------

    const { data: orderData } = await axios.post("/api/v1/payment/process", {
      amount,
    });

    console.log("Order Response:", orderData);

    // --------------------------------
    // 3. Get order from response
    // --------------------------------

    const { order } = orderData;

    console.log("Razorpay Order:", order);

    if (!order) {
      console.error("Order was not returned by backend");
      return;
    }

    // --------------------------------
    // 4. Razorpay Checkout options
    // --------------------------------

    const options = {
      key: key,

      amount: order.amount,

      currency: order.currency,

      name: "Premium Cars",

      description: "Premium Car Booking",

      order_id: order.id,

      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "9999999999",
      },

      theme: {
        color: "#F37254",
      },

      handler: function (response) {
        console.log("Payment ID:", response.razorpay_payment_id);

        console.log("Order ID:", response.razorpay_order_id);

        console.log("Signature:", response.razorpay_signature);
//         navigate(
//   `/paymentSuccess?reference=${response.razorpay_payment_id}`
// );
      },

      modal: {
        ondismiss: function () {
          console.log("Payment popup closed");
        },
      },
    };

    // --------------------------------
    // 5. Open Razorpay
    // --------------------------------

    const razorpay = new window.Razorpay(options);

    razorpay.open();
  } catch (error) {
    console.error("Payment Error:", error);

    if (error.response) {
      console.error("Backend Response:", error.response.data);
    }
  }
};

const Products = () => {
  const navigate =useNavigate()
  return (
    <section className="min-h-screen bg-gray-950 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-red-500">
            Premium Collection
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Choose Your <span className="text-red-500">Dream Car</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Explore our collection of premium and performance cars.
          </p>
        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-500/10"
            >
              {/* Image */}

              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-70" />

                <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  NEW
                </span>

                <button
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-red-600"
                  aria-label="Add to favorites"
                >
                  ♥
                </button>
              </div>

              {/* Content */}

              <div className="p-5">
                <h2 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-red-500">
                  {product.title}
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Premium • Automatic • Petrol
                </p>

                {/* Price */}

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Price</p>

                    <p className="text-2xl font-bold text-white">
                      ₹{product.price}
                    </p>
                  </div>

                  <span className="text-sm text-gray-500">/ day</span>
                </div>

                {/* Payment Button */}

                <button
                  className="mt-5 w-full rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 active:scale-95"
                  onClick={() => checkoutHandler(product.price)}
                >
                  Pay ₹{product.price}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
