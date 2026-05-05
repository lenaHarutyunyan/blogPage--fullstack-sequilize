import { IoIosSend } from "react-icons/io";
import Page from "../components/layout/Page";
import { useState } from "react";

function ChatPage() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    return (
        <Page title="Chat">
            <div className="flex border border-white w-[70%] h-[70vh]">
                {/* stex username u namaki kesy u ete new namak ka inchvor ayl guyna orinak opened */}
                <div className="border w-[50%] border-white">
                </div>

                {/* chaty namak grelu texy */}
                <div className="flex flex-col border border-red-400 w-[50%] h-full">
                    <div className="flex w-full border border-red-300">
                        {/* messages.map */}
                    </div>
                    <div className="flex border border-red-300 py-1 px-2">
                        <input
                            type="text"
                            className="flex flex-1 text-white outline-none"
                            placeholder="Message..."
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        <span className="text-white text-2xl cursor-pointer"><IoIosSend /></span>
                    </div>
                </div>
            </div>
        </Page>
    )
}

export default ChatPage;
