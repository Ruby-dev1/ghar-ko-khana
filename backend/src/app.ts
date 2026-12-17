import express from "express";
import authRouter from "./routes/auth.routes";
const app = express();

//* Middleware

app.use(express.json());

//* Mount authentication routes
app.use("/api/v1/auth", authRouter);
//* Test routing

app.use("/", (req, res) => {
  res.send("Welcome to Ghar Ko Khana API 🍛");
});

export default app;













