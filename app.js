const express = require("express");
const authRoutes = require("./routes/authRoute");
const noteRoutes = require("./routes/noteRoutes");
const app = express();

//Middleware
app.use(express.json());

//AuthRoutes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/notes", noteRoutes);

app.get("/", (req, res) => {
  res.send("Note APP is runnning");
});

module.exports = app;
