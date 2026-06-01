const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia");

const UserSchema = new mongoose.Schema({
  name: String,
  followers: Number
});

const PostSchema = new mongoose.Schema({
  username: String,
  content: String,
  likes: Number,
  comments: [String]
});

const User = mongoose.model("User", UserSchema);
const Post = mongoose.model("Post", PostSchema);

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.post("/post", async (req, res) => {
  const post = new Post({
    username: req.body.username,
    content: req.body.content,
    likes: 0,
    comments: []
  });

  await post.save();
  res.json(post);
});

app.post("/like/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes++;
  await post.save();
  res.json(post);
});

app.listen(3000, () => {
  console.log("Server Running");
});