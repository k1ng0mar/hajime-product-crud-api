// In-memory storage. This stands in for the database, so the
// products reset every time the server restarts.
let products = [];
// IDs only go up, even after a delete, so an old ID never
// gets reused for a different product.
let nextId = 1;

function createProduct(data) {
  const product = { id: nextId++, ...data };
  products.push(product);
  return product;
}

// Return copies so code outside this file cannot change
// the stored products by accident.
function getAllProducts() {
  return products.map((product) => ({ ...product }));
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

function updateProduct(id, data) {
  const product = getProductById(id);
  if (!product) {
    return null;
  }
  Object.assign(product, data);
  return product;
}

function deleteProduct(id) {
  const product = getProductById(id);
  if (!product) {
    return null;
  }
  products = products.filter((item) => item.id !== id);
  return product;
}

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
