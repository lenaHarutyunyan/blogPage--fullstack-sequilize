const db = require("../service/models");

const { Comment, Post, User } = db;

const addComment = async (req, res) => {
    try {
        const { text, parent_id } = req.body;
        const { postId } = req.params;

        const user_id = req.user.userId;
        const user = await User.findByPk(user_id);
        const userName = user.dataValues.firstName;

        const result = await Comment.create({
            text,
            userName,
            post_id: postId,
            parent_id: parent_id || null,
            user_id
        });

        res.status(201).json({
            result: result,
            message: "Comment created"
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

const getCommentsByPost = async (req, res) => {
    try {
        const { postId } = req.params;

        const result = await Comment.findAndCountAll({
            where: { post_id: postId },
            order: [['createdAt', 'DESC']]
        });
        const comments = result.rows;
        const count = result.count;

        res.status(200).json({
            result: { comments, count },
            message: "Comment created"
        });
    } catch (error) {
        console.error("Ошибка при получении комментариев:", error);
        res.status(500).json({ result: null, message: "Server error" });
    }
};

module.exports = { addComment, getCommentsByPost };
