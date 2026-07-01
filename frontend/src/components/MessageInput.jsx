import { useState } from "react";

import socket from "../services/socket";

function MessageInput({ user }) {

    const [text, setText] = useState("");

    function send() {

        if (!text) return;

        socket.emit("send_message", {

            user,

            text

        });

        setText("");

    }

    return (

        <div className="send">

            <input

                value={text}

                onChange={(e) => setText(e.target.value)}

            />

            <button onClick={send}>

                Send

            </button>

        </div>

    );

}

export default MessageInput;