import express from "express";
import cors from "cors";
import bookingRoutes from "./bookingRoutes.js";
import flightRoutes from "./flightRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Root test route
app.get("/", (req, res) => {
  res.send("✅ BACKEND IS WORKING PERFECTLY");
});

// Login page (GET)
app.get("/login", (req, res) => {
  res.send(`
    <html>
      <head>
        <style>
          body {
            background-color: lightblue;
            font-family: Arial, sans-serif;
            text-align: center;
            padding-top: 50px;
          }
          h1 { color: darkblue; }
        </style>
      </head>
      <body>
        <h1>✈️ Flight Booking Login Page ✈️</h1>
        <form method="POST" action="/login">
          <input type="text" name="username" placeholder="👤 Username" /><br/><br/>
          <input type="password" name="password" placeholder="🔑 Password" /><br/><br/>
          <button type="submit">🚀 Login</button>
        </form>
      </body>
    </html>
  `);
});

// Login form submission (POST)
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "1234") {
    res.json({ message: "Login successful!" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// Mount routes
app.use("/bookings", bookingRoutes);
app.use("/flights", flightRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
