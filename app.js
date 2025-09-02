const express = require("express");
const app = express();
const homeRouter = require("./routes/homeViewRoutes");
const studioRouter = require("./routes/studioViewRoutes");
const usersRouter = require("./routes/usersRoutes");
const path = require("path");
const AppError = require("./utils/appError");
const globalErrorHandler = require("./controllers/errorController");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const hpp = require("hpp");
const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again in an hour!",
});

dotenv.config({ path: "./config.env" });

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(mongoSanitize());
app.use(xss());
app.use(hpp({}));

app.use("/api", limiter);

app.use(
  helmet.contentSecurityPolicy({
    useDefaults: false,
    directives: {
      defaultSrc: ["'self'"],

      connectSrc: ["'self'", "ws://127.0.0.1:*"],

      scriptSrc: [
        "'self'",
        "https://cdnjs.cloudflare.com",
        "'unsafe-inline'", // ⚠️ Use nonce-based approach in production
      ],

      styleSrc: [
        "'self'",
        "fonts.googleapis.com",
        "https://cdn.jsdelivr.net",
        "https://cdnjs.cloudflare.com",
        "'unsafe-inline'", // ⚠️ Use nonce-based approach in production
      ],

      fontSrc: ["'self'", "fonts.gstatic.com", "https://cdnjs.cloudflare.com"],

      imgSrc: ["'self'", "https://cdn.jsdelivr.net", "data:"],

      upgradeInsecureRequests: [],
    },
  })
);

//app.use(
//  helmet.contentSecurityPolicy({
//    useDefaults: false,
//    directives: {
//      defaultSrc: ["'self'"],
//      connectSrc: ["'self'", "ws://127.0.0.1:*"],
//
//      scriptSrc: [
//        "'self'",
//        "https://cdnjs.cloudflare.com/ajax/libs/axios/0.18.0/axios.min.js"
//      ],
//
//      styleSrc: [
//        "'self'",
//        "fonts.googleapis.com",
//        "w3.org/*",
//        "https://cdn.jsdelivr.net",
//        "https://cdnjs.cloudflare.com"
//      ],
//
//      fontSrc: [
//        "'self'",
//        "fonts.gstatic.com",
//        "https://cdnjs.cloudflare.com"
//      ],
//
//      imgSrc: [
//        "'self'",
//        "https://cdn.jsdelivr.net",
//        "data:"
//      ],
//
//      upgradeInsecureRequests: [],
//    },
//  })
//);
//
app.get("/.well-known/*", (req, res) => {
  res.status(404).end();
});

//test middleware
app.use((req, res, next) => {
  console.log(req.cookies);
  next();
});


app.use("/api/users", usersRouter);
app.use("/", homeRouter);
app.use("/", studioRouter);
app.all("*", (req, res, next) => {
  const err = new AppError(
    `Can't find ${req.originalUrl} on this server!`,
    404
  );
  next(err);
});

app.use(globalErrorHandler);
module.exports = app;
