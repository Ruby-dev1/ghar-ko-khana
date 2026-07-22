import express from "express";

const app = express();

//* Middleware

app.use(express.json());

//* Test routing

app.use("/", (req, res) => {
  res.send("Welcome to Ghar Ko Khana API 🍛");
});

export default app;
