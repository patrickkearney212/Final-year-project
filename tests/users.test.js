const UserModel = require('../models/userModel');

describe('User Model', () => {
  let createdUserId;
  const uniqueEmail = `john${Date.now()}@example.com`;

  it('should create a new user', async () => {
    const user = await UserModel.createUser('John Doe', uniqueEmail, 'password123');
    createdUserId = user.id;
    expect(user).toHaveProperty('id');
    expect(user.name).toBe('John Doe');
    expect(user.email).toBe(uniqueEmail);
  });

  it('should fetch all users', async () => {
    const users = await UserModel.getAllUsers();
    expect(Array.isArray(users)).toBe(true);
  });

  it('should fetch user by ID', async () => {
    if (!createdUserId) return;
    const user = await UserModel.getUserById(createdUserId);
    expect(user).toBeDefined();
  });

  it('should update user', async () => {
    if (!createdUserId) return;
    const user = await UserModel.updateUser(createdUserId, 'Jane Doe', 'jane@example.com');
    expect(user.name).toBe('Jane Doe');
  });

  it('should delete user', async () => {
    if (!createdUserId) return;
    const success = await UserModel.deleteUser(createdUserId);
    expect(success).toBe(true);
  });
});
