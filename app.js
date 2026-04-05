const express = require("express");
const app = express();

app.use(express.json());

// 👇 THIS LINE IS VERY IMPORTANT
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const recordRoutes = require("./routes/recordRoutes");
app.use("/api/records", recordRoutes);

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

const connectDB = require("./config/db");
const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
};

startServer();
