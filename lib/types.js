// Product type definition
export const createProduct = (
  id,
  name,
  price,
  description,
  image,
  category,
  stock = 10
) => ({
  id,
  name,
  price,
  description,
  image,
  category,
  stock,
  rating: Math.floor(Math.random() * 2) + 4, // Random rating between 4-5
  reviews: Math.floor(Math.random() * 100) + 10, // Random reviews 10-110
});

// Cart item type definition
export const createCartItem = (product, quantity = 1) => ({
  id: product.id,
  product,
  quantity,
  total: product.price * quantity,
});

// Order type definition
export const createOrder = (id, items, total, status = "pending") => ({
  id,
  items,
  total,
  status,
  createdAt: new Date().toISOString(),
});
