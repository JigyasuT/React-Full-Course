import React, { useContext } from "react";
import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { ImCross } from "react-icons/im";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";

const Home = () => {
  const items = useSelector((state) => state.cart);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const deliveryFee = 20;
  const taxes = (subtotal * 0.5) / 100;
  const total = Math.floor(subtotal + deliveryFee + taxes);

  const { cate, setCate, input, showCart, setShowCart } =
    useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <Nav />

      {!input && (
        <div className="flex flex-wrap justify-center items-center gap-6 w-full">
          {Categories.map((item) => (
            <div
              key={item.name}
              className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-2xl hover:bg-green-200 cursor-pointer transition-all duration-700"
              onClick={() => filter(item.name)}
            >
              <div>{item.Image}</div>
              <div>{item.name}</div>
            </div>
          ))}
        </div>
      )}

      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-10 pb-10">

        {cate.length>1? cate.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            type={item.food_type}
          />
        )): <div flex justify-center items-center h-full text-2xl text-gray-500 font-semibold>No Dish Found</div> }
       
      </div>

      {/* Cart Sidebar */}
      <div
        className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-lg p-6 transition-all duration-500 flex flex-col overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-full flex justify-between items-center">
          <span className="text-green-500 text-lg font-semibold">
            Order Items
          </span>

          <ImCross
            className="w-5 h-5 text-green-500 cursor-pointer"
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            <div className="w-full mt-8 flex flex-col gap-5">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  image={item.image}
                  price={item.price}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className="w-full border-y-2 border-gray-300 mt-8 p-6 flex flex-col gap-4">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-600">
                  Subtotal
                </span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-600">
                  Delivery Fee
                </span>
                <span>₹{deliveryFee}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-600">
                  Taxes
                </span>
                <span>₹{taxes.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-4 border-t">
                <span className="text-2xl font-bold text-gray-700">
                  Total
                </span>
                <span className="text-2xl font-bold">
                  ₹{total}
                </span>
              </div>

              <button className="w-full mt-4 p-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-300" onClick={()=>toast.success("Order Placed")}>
                Place Order
              </button>
            </div>
          </>
        ) : (
          <div className="flex justify-center items-center h-full text-2xl text-gray-500 font-semibold">
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;