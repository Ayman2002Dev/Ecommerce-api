const express = require("express");
require("dotenv").config();

const app = express();
const cors = require("cors");
const connectDB = require("./config/db");
const statusText = require("./utils/statustext");
const productRouters = require("./routes/productRoutes");
const userRouters = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const passport = require("passport");
const session = require("express-session");
const { Strategy: GoogleStrategy } = require("passport-google-oauth20");

app.use(express.json());
app.use(cors());
app.use("/api/products", productRouters);
app.use("/api/users", userRouters);

app.use("/api/cart", cartRoutes);

connectDB();

// SignUp With Google
app.use(
  session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());
app.use("/api/auth", authRoutes);
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      console.log(accessToken);
      console.log(refreshToken);

      return done(null, profile);
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// Get routes
app.all(/.*/, (req, res) => {
  res.status(404).json({ status: statusText.FAIL, message: "Page not found" });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.log(err.stack);
  res
    .status(500)
    .json({ status: statusText.ERROR, message: "Something went wrong!" });
});

app.listen(process.env.PORT || 3000, (req, res) => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
