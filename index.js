// import "dotenv/config";
// import express from "express";
// import axios from "axios";

// const app = express();
// const PORT = process.env.PORT || 8000;
// const API_BASE = process.env.API_BASE || "https://jsonplaceholder.typicode.com";

// app.use(express.json());

// app.get("/get-posts", async (req, res) => {
//   try {
//     const response = await axios.get(`${API_BASE}/posts`);
//     res.status(200).json(response.data);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch posts" });
//   }
// });
// app.get("/get-posts", async (req, res) => {
//   try {
//     console.log("Fetching posts from JSONPlaceholder...");
//     const response = await axios.get(`${API_BASE}/posts`);

//     console.log(`Successfully fetched ${response.data.length} posts`);
//     // Return the actual API response
//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.error("Error fetching posts:", error.message);

//     if (error.response) {

//       res.status(error.response.status).json({ error: error.response.data });
//     } else {

//       res
//         .status(500)
//         .json({ error: "Failed to fetch posts from external API" });
//     }
//   }
// });

// app.post("/create-post", async (req, res) => {
//   try {
//     console.log("Creating new post...");
//     const payload = req.body;

//     // Basic validation
//     if (!payload.title || !payload.body) {
//       return res.status(400).json({ error: "Title and body are required" });
//     }

//     const response = await axios.post(`${API_BASE}/posts`, payload);

//     console.log("Post created successfully");
//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.error("Error creating post:", error.message);

//     if (error.response) {
//       res.status(error.response.status).json({ error: error.response.data });
//     } else {
//       res.status(500).json({ error: "Failed to create post" });
//     }
//   }
// });

// app.put("/update-post/:id", async (req, res) => {
//   const id = req.params.id;

//   try {
//     console.log(`Updating post ${id}...`);

//     if (!id || isNaN(id)) {
//       return res.status(400).json({ error: "Valid post ID is required" });
//     }

//     const response = await axios.put(`${API_BASE}/posts/${id}`, req.body);

//     console.log(`Post ${id} updated successfully`);
//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.error(`Error updating post ${id}:`, error.message);

//     if (error.response) {
//       res.status(error.response.status).json({ error: error.response.data });
//     } else {
//       res.status(500).json({ error: `Failed to update post ${id}` });
//     }
//   }
// });

// app.delete("/delete-post/:id", async (req, res) => {
//   const id = req.params.id;

//   try {
//     console.log(`Deleting post ${id}...`);

//     if (!id || isNaN(id)) {
//       return res.status(400).json({ error: "Valid post ID is required" });
//     }

//     const response = await axios.delete(`${API_BASE}/posts/${id}`);

//     console.log(`Post ${id} deleted successfully`);
//     // JSONPlaceholder returns an empty object for delete, but we forward status
//     res.status(response.status).json({
//       message: `Post ${id} deleted successfully`,
//       data: response.data,
//     });
//   } catch (error) {
//     console.error(`Error deleting post ${id}:`, error.message);

//     if (error.response) {
//       res.status(error.response.status).json({ error: error.response.data });
//     } else {
//       res.status(500).json({ error: `Failed to delete post ${id}` });
//     }
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
//   console.log(`Using API: ${API_BASE}`);
// });

import express from "express";
import dotenv from "dotenv";
import router from "./crud.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/", router);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
