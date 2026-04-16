const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const PORT = 3000;

// In-memory storage
let orders = [];

// Price list
const priceList = {
  Shirt: 20,
  Pants: 25,
  Saree: 50
};



// 1. CREATE ORDER
app.post("/orders", (req, res) => {
  const { customerName, phone, garments } = req.body;

  if (!customerName || !phone || !garments) {
    return res.status(400).json({ message: "Invalid input" });
  }

  let totalAmount = 0;

  garments.forEach(item => {
    const price = priceList[item.type] || 0;
    totalAmount += price * item.quantity;
  });

  // delivery date (+2 days)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 2);

  const order = {
    id: uuidv4(),
    customerName,
    phone,
    garments,
    totalAmount,
    status: "RECEIVED",
    estimatedDelivery: deliveryDate
  };

  orders.push(order);

  res.json({
    orderId: order.id,
    totalAmount
  });
});



// 2. UPDATE ORDER STATUS
app.put("/orders/:id/status", (req, res) => {
  const { status } = req.body;

  const validStatus = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

  if (!validStatus.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = status;

  res.json(order);
});



// 3. VIEW ORDERS + FILTER
app.get("/orders", (req, res) => {
  const { status, search } = req.query;

  let result = orders;

  if (status) {
    result = result.filter(o => o.status === status);
  }

  if (search) {
    result = result.filter(o =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search)
    );
  }

  res.json(result);
});



// 4. DASHBOARD
app.get("/dashboard", (req, res) => {
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const statusCount = {
    RECEIVED: 0,
    PROCESSING: 0,
    READY: 0,
    DELIVERED: 0
  };

  orders.forEach(o => {
    statusCount[o.status]++;
  });

  res.json({
    totalOrders,
    totalRevenue,
    ordersPerStatus: statusCount
  });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});