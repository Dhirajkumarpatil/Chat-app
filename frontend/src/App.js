import { useState } from "react";

import Login from "./components/Login";
import Chat from "./components/Chat";

function App() {

    const [user, setUser] = useState("");

    return (

        <div>

            {
                user ?

                <Chat
                    user={user}
                    setUser={setUser}
                />

                :

                <Login
                    setUser={setUser}
                />

            }

        </div>

    );

}

export default App;