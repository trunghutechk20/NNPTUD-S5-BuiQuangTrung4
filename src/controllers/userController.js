const User = require('../models/user');
const Response = require('../utils/response');

exports.createUser = async (req, res) => {
  try {
    const { username, password, email, fullName, avatarUrl, role } = req.body;
    const user = new User({ username, password, email, fullName, avatarUrl, role });
    await user.save();
    const u = user.toObject(); delete u.password;
    return Response.created(res, u, 'User created');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Username or email must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.getUsers = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = { isDelete: { $ne: true } };
    if (q) filter.$or = [{ username: { $regex: q, $options: 'i' } }, { fullName: { $regex: q, $options: 'i' } }];
    const list = await User.find(filter).select('-password').sort({ createdAt: -1 });
    return Response.success(res, list, 'Users fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const u = await User.findOne({ _id: id, isDelete: { $ne: true } }).select('-password');
    if (!u) return Response.error(res, 404, 'User not found');
    return Response.success(res, u, 'User fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getUserByUsername = async (req, res) => {
  try {
    const username = req.params.username;
    const u = await User.findOne({ username, isDelete: { $ne: true } }).select('-password');
    if (!u) return Response.error(res, 404, 'User not found');
    return Response.success(res, u, 'User fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    if (updates.password) {
      const user = await User.findOne({ _id: id, isDelete: { $ne: true } });
      if (!user) return Response.error(res, 404, 'User not found');
      Object.assign(user, updates);
      await user.save();
      const u = user.toObject(); delete u.password;
      return Response.success(res, u, 'User updated');
    }
    const user = await User.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: updates }, { new: true }).select('-password');
    if (!user) return Response.error(res, 404, 'User not found');
    return Response.success(res, user, 'User updated');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Username or email must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.softDeleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { isDelete: true } }, { new: true }).select('-password');
    if (!user) return Response.error(res, 404, 'User not found or already deleted');
    return Response.success(res, user, 'User soft-deleted');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.activateUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) return Response.error(res, 400, 'email and username are required');
    const user = await User.findOneAndUpdate({ email, username, isDelete: { $ne: true } }, { $set: { status: true } }, { new: true }).select('-password');
    if (!user) return Response.error(res, 404, 'No matching user found');
    return Response.success(res, user, 'User activated');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};
