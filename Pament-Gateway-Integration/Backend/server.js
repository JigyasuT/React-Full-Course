import app from "./app.js";
import dotenv from "dotenv";
import Razorpay from "razorpay"
dotenv.config({ path: "./config/config.env" });


export const instance = new Razorpay({
  key_id: process.env.Razorpay_API_KEY,
  key_secret: process.env.Razorpay_API_SECRET
});


app.listen(process.env.PORT, () => {
  console.log(`server started at ${process.env.PORT}`);
});
