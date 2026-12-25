const Product = require('../Model/Product');

// Only name and price are required. The other properties are
// optional, but they still have to be the right type when sent.
function validateProduct(body) {
  if (!body || typeof body !== 'object') {
    return 'Request body must be a JSON object';
  }
  if (typeof body.name !== 'string' || body.name.trim() === '') {
    return 'name is required and must be a non-empty string';
  }
  if (typeof body.price !== 'number' || Number.isNaN(body.price) || body.price < 0) {
    return 'price is required and must be a number of 0 or more';
  }
  if (body.category !== undefined && typeof body.category !== 'string') {
    return 'category must be a string';
  }
  if (body.inStock !== undefined && typeof body.inStock !== 'boolean') {
    return 'inStock must be a boolean';
  }
  const stringFields = [
    'description',
    'brand',
    'countryOfOrigin',
    'manufacturingDate',
    'expiryDate',
  ];
  for (const field of stringFields) {
    if (body[field] !== undefined && typeof body[field] !== 'string') {
      return `${field} must be a string`;
    }
  }
  if (
    body.quantity !== undefined &&
    (!Number.isInteger(body.quantity) || body.quantity < 0)
  ) {
    return 'quantity must be a whole number of 0 or more';
  }
  return null;
}

// Fill in defaults for anything the client left out, so every
// product ends up with the same ten properties.
function productData(body) {
  return {
    name: body.name.trim(),
    price: body.price,
    category: body.category ? body.category.trim() : '',
    inStock: body.inStock !== undefined ? body.inStock : true,
    description: body.description ? body.description.trim() : '',
    brand: body.brand ? body.brand.trim() : '',
    quantity: body.quantity !== undefined ? body.quantity : 0,
    countryOfOrigin: body.countryOfOrigin ? body.countryOfOrigin.trim() : '',
    manufacturingDate: body.manufacturingDate || '',
    expiryDate: body.expiryDate || '',
  };
}

// Create a product
const createProduct = async (req, res) => {
  try {
    const message = validateProduct(req.body);
    if (message) {
      return res.status(400).json({ message });
    }
    const product = Product.createProduct(productData(req.body));
    return res.status(201).json(product);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

// Get all products
const getAllProducts = async (req, res) => {
  try {
    return res.json(Product.getAllProducts());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

// Get a product by ID
const getProductById = async (req, res) => {
  try {
    const product = Product.getProductById(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

// Update a product. PUT sends the full product, so this
// replaces the stored values instead of patching some of them.
const updateProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Product.getProductById(id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const message = validateProduct(req.body);
    if (message) {
      return res.status(400).json({ message });
    }
    return res.json(Product.updateProduct(id, productData(req.body)));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

// Delete a product
const deleteProduct = async (req, res) => {
  try {
    const product = Product.deleteProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
