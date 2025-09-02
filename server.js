const app = require("./app");
const mongoose = require("mongoose");

process.on("uncaughtException", (err) => {
  console.log("UNHANDLER Exception! 💥 shutting down...");
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

const port = process.env.PORT || 3000;
const DB = process.env.DATABASE.replace('<db_password>', process.env.DATABASE_PASSWORD); 

mongoose
     .connect(DB, {})
     .then(() => console.log('DB connection successful!'));


//const uri = "mongodb://localhost:27017/Audioly"; // Replace with your MongoDB server address and database name
//mongoose
//  .connect(uri)
//  .then(() => console.log("Connected to MongoDB"))
//  .catch((err) => console.error("Error connecting to MongoDB:", err));

const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

process.on("unhandledRejection", (err) => {
  console.log(err.name, err.message);
  console.log("UNHANDLER REJECTION! 💥 shutting down...");
  server.close(() => {
    process.exit(1);
  });
});
