import { useEffect, useRef, useState } from "react";
import { api } from "../../api/api";
import AddComment from "../ui/AddComment";

function Comments({ postId }: { postId: number }) {
    const [comment, setComment] = useState<string>("");
    const [comments, setComments] = useState<any[]>([]);
    const [parentId, setParentId] = useState<number | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [commentCount, setCommentCount] = useState<null | number>(null);

    const fetchComments = async () => {
        const res = await api(`posts/${postId}/comments`);
        if (res.ok) {
            const data = await res.json();
            setComments(data.result.comments || []);
            setCommentCount(data.result.count)
        }
    };

    useEffect(() => {
        fetchComments();
    }, [postId]);

    const addComment = async (parentId: number | null) => {
        if (!comment.trim()) return;

        const res = await api(`posts/${postId}/comments`, {
            method: "POST",
            item: {
                text: comment,
                parent_id: parentId
            }
        });

        if (res.ok) {
            const data = await res.json();

            setComments(prev => [data.result, ...prev]);
            setComment("");
        } else {
            console.error("Failed to add comment");
        }
    };

    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 border p-2">
                <h1 className="text-gray-50/45">Comments: {commentCount}</h1>
                {comments.map((com) => (
                    <div
                        className="flex bg-gray-700 p-2 justify-between"
                        key={com.id}
                    >
                        <div className="flex flex-col gap-1">
                            <span className="font-bold text-sm rounded-r-2xl bg-gray-600 text-gray-300 self-start px-1">{com.userName}</span>
                            <span>{com.text}</span>
                        </div>
                        <button
                            className="flex text-gray-50/40 cursor-pointer"
                            onClick={() => {
                                setParentId(com.id);
                                inputRef.current?.focus();
                                setComment(com.userName + ", ")
                            }}
                        >
                            reply
                        </button>
                    </div>
                ))}
                <AddComment
                    comment={comment}
                    setComment={setComment}
                    addComment={addComment}
                    inputRef={inputRef}
                    parentId={parentId}
                />
            </div>
        </div>
    );
}

export default Comments;
