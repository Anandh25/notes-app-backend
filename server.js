const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const connectDB = require("./config/db");

const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
  });
};

startServer();
