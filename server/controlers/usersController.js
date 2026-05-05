const db = require("../service/models");
const {User, Post, Like} = db;

const Jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
    throw new Error("JWT_SECRET is not defined");
}

const registerUser = async (req, res) => {
    try {
        const {firstName, lastName, email, password} = req.body;

        if (!password || password.length < 8) {
            return res.status(400).json({
                result: null,
                message: "Your password must be at least 8 characters long"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const existingUser = await User.findOne({
            where: {email}
        });

        if (existingUser) {
            return res.status(409).json({
                result: null,
                message: "Email already exists"
            });
        }

        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });

        const safeUser = newUser.toJSON();
        delete safeUser.password;

        res.status(201).json({
            result: safeUser,
            message: "success"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            result: null,
            message: "Server error"
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                result: null,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            where: {email}
        });

        if (!user) {
            return res.status(401).json({
                result: null,
                message: "Wrong login or password"
            });
        }

        const checkPasswords = await bcrypt.compare(password, user.password);

        if (!checkPasswords) {
            return res.status(401).json({
                result: null,
                message: "Wrong login or password"
            });
        }

        const token = Jwt.sign(
            {userId: user.id},
            SECRET_KEY,
            {expiresIn: "24h"}
        );

        res.json({
            result: {token, userId: user.id},
            message: "logined"
        });

    } catch (error) {
        console.log(error);
        res.status(401).json({
            result: null,
            message: error.message
        });
    }
};

const getUserProfilData = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const user = await User.findByPk(user_id);

        const posts = await Post.findAll({
            where: {
                author_id: user_id
            },
            order: [["createdAt", "DESC"]]
        });

        const likes = await Like.findAll({
            where: {user_id}
        });

        const likedIds = new Set(likes.map(like => like.post_id));

            const userPosts = posts.map(post => ({
            ...post.toJSON(),
            liked: likedIds.has(post.id)
        }));

        return res.json({
            result: {
                user,
                userPosts
            },
            message: "users posts data"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            result: null,
            message: "Server error"
        });
    }
};

const changePassword = async (req, res) => {
    try {
        const {oldPassword, newPassword} = req.body;

        if (!newPassword || newPassword.length < 8) {
            return res.status(400).json({
                result: null,
                message: "New password must be at least 8 characters"
            });
        }

        const userID = req.user.userId;
        const user = await User.findByPk(userID);

        const checkPasswords = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!checkPasswords) {
            return res.status(400).json({
                result: null,
                message: "Incorrect old password"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await User.update(
            {password: hashedPassword},
            {where: {id: userID}}
        );

        res.status(200).json({
            result: null,
            message: "Password changed successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            result: null,
            message: "Server error"
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfilData,
    changePassword,
};
