const users = [];

function addUser(username) {

    users.push(username);

}

function removeUser(username) {

    const index = users.indexOf(username);

    if (index > -1) {

        users.splice(index, 1);

    }

}

function getUsers() {

    return users;

}

module.exports = {

    addUser,

    removeUser,

    getUsers

};