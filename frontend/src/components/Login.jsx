import { useState } from "react";

import API from "../services/api";

function Login({ setUser }) {

    const [username, setUsername] = useState("");

    async function login() {

        const response = await API.post("/login", {

            username

        });

        setUser(response.data.username);

    }

    return (

        <div className="card">

            <h2>Login</h2>

            <input

                placeholder="Enter Username"

                value={username}

                onChange={(e) => setUsername(e.target.value)}

            />

            <button onClick={login}>

                Login

            </button>

        </div>

    );

}

export default Login;