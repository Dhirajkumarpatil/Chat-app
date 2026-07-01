function Message({ message, user }) {

    return (

        <div

            className={

                message.user === user

                ?

                "me"

                :

                "other"

            }

        >

            <b>{message.user}</b>

            <p>{message.text}</p>

            <small>{message.time}</small>

        </div>

    );

}

export default Message;