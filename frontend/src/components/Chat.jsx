import { useState, useEffect } from "react";

import socket from "../services/socket";

import Navbar from "./Navbar";
import Message from "./Message";
import MessageInput from "./MessageInput";

function Chat({ user, setUser }) {

    const [messages, setMessages] = useState([]);

    useEffect(() => {

        socket.on("receive_message", (message) => {

            setMessages((previous) => [

                ...previous,

                message

            ]);

        });

        return () => {

            socket.off("receive_message");

        };

    }, []);

    return (

        <div className="wrap">

            <Navbar

                user={user}

                setUser={setUser}

                setMessages={setMessages}

            />

            <div className="msgs">

                {

                    messages.map((message, index) => (

                        <Message

                            key={index}

                            message={message}

                            user={user}

                        />

                    ))

                }

            </div>

            <MessageInput

                user={user}

            />

        </div>

    );

}

export default Chat;