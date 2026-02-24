import { Router } from "express";

const router = Router();

router.post("/", (req, res) => {
  res.json({ message: "Login working" });
});

export default router;