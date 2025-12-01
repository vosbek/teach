/**
 * User Model
 * Database operations for users table
 */

// Simulated database (in real app, this would be actual DB connection)
const database = {
    users: []
};

let nextId = 1;

async function findByEmail(email) {
    return database.users.find(user => user.email === email) || null;
}

async function findByUsername(username) {
    return database.users.find(user => user.username === username) || null;
}

async function findById(id) {
    return database.users.find(user => user.id === id) || null;
}

async function create(userData) {
    const user = {
        id: nextId++,
        ...userData
    };

    database.users.push(user);

    // Return user without password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

async function update(id, updates) {
    const userIndex = database.users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        throw new Error('User not found');
    }

    database.users[userIndex] = {
        ...database.users[userIndex],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    // Return updated user without password
    const { password, ...userWithoutPassword } = database.users[userIndex];
    return userWithoutPassword;
}

async function deleteUser(id) {
    const userIndex = database.users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        throw new Error('User not found');
    }

    database.users.splice(userIndex, 1);
    return true;
}

// Export all database operations
module.exports = {
    findByEmail,
    findByUsername,
    findById,
    create,
    update,
    deleteUser
};
