const express = require("express");
const router = express.Router();
const  createOrder  = require("../controller/paymentController");

router.post("/payment-razorpay", createOrder.createOrder);

module.exports = router;
