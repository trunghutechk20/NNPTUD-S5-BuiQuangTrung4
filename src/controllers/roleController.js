const Role = require('../models/role');
const Response = require('../utils/response');

exports.createRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const role = new Role({ name, description });
    await role.save();
    return Response.created(res, role, 'Role created');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Role name must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDelete: { $ne: true } }).sort({ createdAt: -1 });
    return Response.success(res, roles, 'Roles fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getRoleById = async (req, res) => {
  try {
    const id = req.params.id;
    const r = await Role.findOne({ _id: id, isDelete: { $ne: true } });
    if (!r) return Response.error(res, 404, 'Role not found');
    return Response.success(res, r, 'Role fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.updateRole = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;
    const r = await Role.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { name, description } }, { new: true });
    if (!r) return Response.error(res, 404, 'Role not found');
    return Response.success(res, r, 'Role updated');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Role name must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.softDeleteRole = async (req, res) => {
  try {
    const id = req.params.id;
    const r = await Role.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { isDelete: true } }, { new: true });
    if (!r) return Response.error(res, 404, 'Role not found or already deleted');
    return Response.success(res, r, 'Role soft-deleted');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};
