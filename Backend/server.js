const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/auth.routes");
const profileRoutes = require("./routes/profile.routes");
const connectDB = require("./config/db");
const todoRoutes = require("./routes/todo.routes")

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/todos", todoRoutes)


app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
