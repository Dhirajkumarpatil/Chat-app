const users = require("../data/users");

const login = (req, res) => {

    const { username } = req.body;

    if (!username) {

        return res.status(400).json({

            message: "Username Required"

        });

    }

    users.addUser(username);

    res.json({

        success: true,

        username

    });

};

const logout = (req, res) => {

    const { username } = req.body;

    users.removeUser(username);

    res.json({

        success: true

    });

};

module.exports = {

    login,

    logout

};