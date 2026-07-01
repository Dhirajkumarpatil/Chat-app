import API from "../services/api";

function Navbar({ user, setUser, setMessages }) {

    async function logout() {

        await API.post("/logout", {

            username: user

        });

        setMessages([]);

        setUser("");

    }

    return (

        <div className="top">

            <h3>{user}</h3>

            <button onClick={logout}>

                Logout

            </button>

        </div>

    );

}

export default Navbar;