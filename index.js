require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get("/api/flowers", (req, res) => {
  res.send("Hello how are you?");
});

// Mount routes
app.use("/api/category", require("./Routes/CategoryRoute"));
app.use("/api/product", require("./Routes/ProductRoute"));
app.use("/api/user", require("./Routes/UserRoute"));
app.use("/api/cart", require("./Routes/CartRoute"));
app.use("/api/order", require("./Routes/OrderRoute"));

const PORT = process.env.PORT || 8000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});