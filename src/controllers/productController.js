const Product = require('../models/product');
const Category = require('../models/category');
const Response = require('../utils/response');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    // optional: check category exists and not deleted
    if (category) {
      const c = await Category.findOne({ _id: category, isDelete: { $ne: true } });
      if (!c) return Response.error(res, 400, 'Invalid category');
    }
    const p = new Product({ name, description, price, category });
    await p.save();
    return Response.created(res, p, 'Product created');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getProducts = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = { isDelete: { $ne: true } };
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }
    const list = await Product.find(filter).populate('category').sort({ createdAt: -1 });
    return Response.success(res, list, 'Products fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const p = await Product.findOne({ _id: id, isDelete: { $ne: true } }).populate('category');
    if (!p) return Response.error(res, 404, 'Product not found');
    return Response.success(res, p, 'Product fetched');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    if (updates.category) {
      const c = await Category.findOne({ _id: updates.category, isDelete: { $ne: true } });
      if (!c) return Response.error(res, 400, 'Invalid category');
    }
    const p = await Product.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: updates }, { new: true });
    if (!p) return Response.error(res, 404, 'Product not found');
    return Response.success(res, p, 'Product updated');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};

exports.softDeleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const p = await Product.findOneAndUpdate({ _id: id, isDelete: { $ne: true } }, { $set: { isDelete: true } }, { new: true });
    if (!p) return Response.error(res, 404, 'Product not found or already deleted');
    return Response.success(res, p, 'Product soft-deleted');
  } catch (err) {
    return Response.error(res, 500, err.message);
  }
};
