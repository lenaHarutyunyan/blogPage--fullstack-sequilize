require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { isAuthorised, optionalAuth } = require("./middleware/auth");
const { sequelize } = require("./service/models")

const PORT = 5000;

const { toggleLike, getUsersLikedPosts } = require("./controlers/likesController");
const { getUserProfilData, changePassword, loginUser, registerUser } = require("./controlers/usersController");
const { editPost, deletePost, addPost, getPostById, getPosts } = require("./controlers/postsController");
const { addComment, getCommentsByPost } = require("./controlers/commentsController");

const app = express();
app.use(cors());
app.use(express.json());

//Post
app.get("/posts", optionalAuth, getPosts);
app.get("/posts/:id", optionalAuth, getPostById);
app.post("/posts", isAuthorised, addPost);
app.delete("/posts/:id", isAuthorised, deletePost);
app.put("/posts/:id", isAuthorised, editPost);

// Auth
app.post("/register", registerUser);
app.post("/login", loginUser);
app.get("/userProfile", isAuthorised, getUserProfilData);
app.post("/changePassword", isAuthorised, changePassword);

//LikePosts
app.post("/likePost/:id", isAuthorised, toggleLike);
app.get("/getUsersLikedPosts", isAuthorised, getUsersLikedPosts);

//CommentPosts
app.post("/posts/:postId/comments", isAuthorised, addComment);
app.get("/posts/:postId/comments", isAuthorised, getCommentsByPost);

const startServer = async () => {
    await sequelize.authenticate();

    app.listen(PORT, () => {
        console.log(`Server worked at http://localhost:${PORT}/`);
    });
};

startServer();
