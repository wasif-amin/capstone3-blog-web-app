import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

var posts = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index.ejs",{ posts: posts });
});
app.get("/compose", (req, res) => {
  res.render("compose.ejs");
});
app.post("/compose", (req, res) => {
  const post = {
    title: req.body.postTitle, 
    content: req.body.postBody
  };
  
  posts.push(post); 
  console.log(posts); 
  res.redirect("/");
});
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
