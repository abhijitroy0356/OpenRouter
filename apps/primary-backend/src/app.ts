import express from "express";
import loginRoutes from "./Routes/Login-routes.js";

const app = express();

app.use(express.json());
app.use("/login", loginRoutes);

export default app;