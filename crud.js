import express from "express";
import axios from "axios";
import { apiHandler } from "./helper.js";

const router = express.Router();
const API_BASE = process.env.API_BASE || "https://jsonplaceholder.typicode.com";

router.get("/get-posts", async (req, res) =>
  apiHandler(res, async () => {
    const { data } = await axios.get(`${API_BASE}/posts`);
    return data;
  })
);

router.post("/create-post", async (req, res) =>
  apiHandler(res, async () => {
    const { data } = await axios.post(`${API_BASE}/posts`, req.body);
    return data;
  })
);

router.put("/update-post/:id", async (req, res) =>
  apiHandler(res, async () => {
    const { id } = req.params;
    const { data } = await axios.put(`${API_BASE}/posts/${id}`, req.body);
    return data;
  })
);

router.delete("/delete-post/:id", async (req, res) =>
  apiHandler(res, async () => {
    const { id } = req.params;
    const { data } = await axios.delete(`${API_BASE}/posts/${id}`);
    return data;
  })
);

export default router;
