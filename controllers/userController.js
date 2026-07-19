const User = require('../models/userModel');

const UserController = {
  // GET /api/users
  async getAllUsers(req, res) {
    try {
      const users = await User.find().select('-password');
      return res.status(200).json(users);
    } catch (err) {
      console.error('Get all users error:', err.message);
      return res.status(500).json({ message: 'Server error fetching users' });
    }
  },

  // GET /api/users/:id
  async getUserById(req, res) {
    try {
      const user = await User.findById(req.params.id).select('-password');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(user);
    } catch (err) {
      console.error('Get user error:', err.message);
      return res.status(500).json({ message: 'Server error fetching user' });
    }
  },

  // PUT /api/users/:id
  async updateUser(req, res) {
    try {
      const { name, email } = req.body;
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { ...(name && { name }), ...(email && { email }) },
        { new: true }
      ).select('-password');

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json({ message: 'User updated', user });
    } catch (err) {
      console.error('Update user error:', err.message);
      return res.status(500).json({ message: 'Server error updating user' });
    }
  },

  // DELETE /api/users/:id
  async deleteUser(req, res) {
    try {
      const deleted = await User.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json({ message: 'User deleted' });
    } catch (err) {
      console.error('Delete user error:', err.message);
      return res.status(500).json({ message: 'Server error deleting user' });
    }
  }
};

module.exports = UserController;
