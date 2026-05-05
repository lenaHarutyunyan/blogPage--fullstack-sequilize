const db = require("../service/models");
const { User, Post, Like } = db;
const { Op } = require("sequelize");

const getPostById = async (req, res) => {
    try {
        const id = req.params.id;
        const user_id = req.user?.userId;

        const post = await Post.findByPk(id);

        if (!post) {
            return res.status(200).json({
                result: null,
                message: "Post not found"
            });
        }

        let liked = false;

        if (user_id) {
            const like = await Like.findOne({
                where: { user_id, post_id: id }
            });

            liked = !!like;
        }

        return res.status(200).json({
            result: { ...post.toJSON(), liked },
            message: "Success"
        });

    } catch (error) {
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

const addPost = async (req, res) => {
    try {
        const author_id = req.user.userId;
        const author = await User.findByPk(author_id);
        const { title, description } = req.body

        const newPost = await Post.create({
            title,
            description,
            author : author.firstName,
            author_id
        });

        return res.status(201).json({
            result: newPost,
            message: "Post saved"
        });

    } catch (error) {
        console.error("Add error:", error);
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

const getPosts = async (req, res) => {
    try {
        const { page = 1, limit = 3, title = "" } = req.query;

        const offset = limit * (page - 1);
        const user_id = req.user?.userId;

        const posts = await Post.findAndCountAll({
            where: {
                title: {
                    [Op.iLike]: `%${title}%`
                }
            },
            order: [["createdAt", "DESC"]],
            limit,
            offset
        });

        const likes = user_id
            ? await Like.findAll({ where: { user_id } })
            : [];

        const likedIds = new Set(likes.map(like => like.post_id));

        const totalItems = posts.count
        const postsWithLike = posts.rows.map(post => ({
            ...post.toJSON(),
            liked: likedIds.has(post.id)
        }));

        const totalPages = Math.ceil(totalItems / limit);

        return res.json({
            result: { posts: postsWithLike, totalPages },
            message: "ok"
        });

    } catch (error) {
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

const deletePost = async (req, res) => {
    try {
        const author_id = req.user.userId;
        const id = req.params.id;

        const result = await Post.destroy({
            where: {
                id,
                author_id
            }
        });

        if (result === 0) {
            return res.status(403).json({
                result: null,
                message: "Forbidden"
            });
        }
        return res.status(200).json({
            result: null,
            message: "Deleted"
        });

    } catch (error) {
        console.error("Delete error:", error);
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

const editPost = async (req, res) => {
    try {
        const author_id = req.user.userId;
        const id = req.params.id;
        const { title, description, author } = req.body;

        const [updatedCount] = await Post.update(
            { title, description, author },
            {
                where: {
                    id,
                    author_id
                }
            })

        if (updatedCount === 0) {
            return res.status(403).json({
                result: null,
                message: "Forbidden or not found"
            });
        }
        return res.status(200).json({
            result: null,
            message: "Post updated successfully"
        });
    } catch (error) {
        console.error("Edit", error);
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

module.exports = {
    getPostById,
    addPost,
    getPosts,
    deletePost,
    editPost
};
