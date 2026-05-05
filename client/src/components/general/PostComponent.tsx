import { useState } from "react";
import { api } from "../../api/api";
import type { Post } from "../../types"
import { FaCommentDots, FaHeart, FaRegHeart } from "react-icons/fa";
import { useAuthContext } from "../../provider/checkIsLoginProvider";
import { useNavigate } from "react-router-dom";
import UpdateActions from "./UpdateActions";
import Comments from "./Comments";

type Props = {
    post: Post;
    moveToPage?: () => void;
    paragraph?: string
    onDelete?: (id: number) => void;
    showComments?: boolean
};

function PostComponent({ post, moveToPage, paragraph, onDelete, showComments }: Props) {

    const [liked, setLiked] = useState(post.liked);
    const { isLogined } = useAuthContext();
    const navigate = useNavigate();

    const handleLikePost = async (id: number) => {
        setLiked(prev => !prev);

        try {
            const res = await api(`likePost/${id}`, { method: "POST" });
            const data = await res.json();
            setLiked(data.liked);
        } catch (error) {
            setLiked(post.liked);
            console.error("Error when Liking", error);
        }
    };

    return (
        <div className="flex flex-col gap-3 bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-900">
            <div className="flex justify-between items-center">
                <h2
                    className="text-xl font-bold cursor-pointer"
                    onClick={moveToPage}
                >
                    {post.author}
                </h2>
                <span className="text-gray-400">{new Date(post.createdAt).toLocaleString()}</span>
            </div>
            <UpdateActions post={post} onDelete={onDelete} />

            <div className="flex justify-between">
                <span>{post.title}</span>
            </div>
            <p className={`italic ${paragraph}`}>{post.description}</p>
            <div className="flex gap-2">
                <span
                    className="text-xl cursor-pointer"
                    onClick={() => { isLogined ? handleLikePost(post.id) : navigate("/login") }}
                >
                    {liked ? <FaHeart /> : <FaRegHeart />}
                </span>
                <span
                    className="text-xl cursor-pointer"
                    onClick={() => navigate(`/posts/${post.id}`)}
                >
                    <FaCommentDots />
                </span>
            </div>
            {showComments && <Comments postId={post.id} />}
        </div>
    );
}

export default PostComponent;
