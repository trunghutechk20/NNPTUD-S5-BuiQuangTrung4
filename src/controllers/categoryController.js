const Category = require('../models/category');
const Response = require('../utils/response');

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const cat = new Category({ name });
    await cat.save();
    return Response.created(res, cat, 'Category created');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Category name must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.getCategories = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = { isDelete: { $ne: true } };
    if (q) filter.name = { $regex: q, $options: 'i' };
    const list = await Category.find(filter).sort({ createdAt: -1 });
    return Response.success(res, list, 'Categories fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const id = req.params.id;
    const cat = await Category.findOne({ _id: id, isDelete: { $ne: true } });
    if (!cat) return Response.error(res, 404, 'Category not found');
    return Response.success(res, cat, 'Category fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;
    const cat = await Category.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { name } }, { new: true });
    if (!cat) return Response.error(res, 404, 'Category not found');
    return Response.success(res, cat, 'Category updated');
  } catch (err) {
    if (err.code === 11000) return Response.error(res, 400, 'Category name must be unique');
    return Response.error(res, 500, err.message);
  }
};

exports.softDeleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const cat = await Category.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { isDelete: true } }, { new: true });
    if (!cat) return Response.error(res, 404, 'Category not found or already deleted');
    return Response.success(res, cat, 'Category soft-deleted');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};
