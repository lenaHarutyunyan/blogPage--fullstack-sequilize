const { Op } = require("sequelize");
const db = require("../service/models");
const { Like, Post } = db;
const toggleLike = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const post_id = req.params.id;

        const deleted = await Like.destroy({
            where: { user_id, post_id }
        });

        if (deleted) {
            return res.status(200).json({
                liked: false,
                message: "Like removed"
            });
        }

        await Like.create({ user_id, post_id });

        return res.status(201).json({
            liked: true,
            message: "Like added"
        });

    } catch (error) {
        return res.status(500).json({
            result: null,
            message: error.message
        });
    }
};

const getUsersLikedPosts = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const likes = await Like.findAll({
            where: { user_id }
        });

        const likedPostsId = likes.map(like => like.post_id);

        const likedPosts = await Post.findAll({
            where: {
                id: {
                    [Op.in]: likedPostsId
                }
            }
        });

        const result = likedPosts.map(post => ({
            ...post.toJSON(),
            liked: true
        }));

        return res.status(200).json({
            result,
            message: "success"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            result: null,
            message: "error server get liked posts"
        });
    }
};

module.exports = {
    toggleLike,
    getUsersLikedPosts
};
