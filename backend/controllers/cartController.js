const Product = require('../models/Product');

// @desc    Get cart items
// @route   GET /api/cart
// @access  Private
const getCartItems = async (req, res) => {
  try {
    // In a real app, you'd get cart from database
    // For now, we'll work with what's sent in the request
    res.json(req.body.cartItems || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add items to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);

    if (product) {
      const cartItem = {
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty: Number(qty),
        countInStock: product.stock,
      };
      res.json(cartItem);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:productId
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { qty } = req.body;
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (product) {
      const cartItem = {
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty: Number(qty),
        countInStock: product.stock,
      };
      res.json(cartItem);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCartItems,
  addToCart,
  updateCartItem,
  removeFromCart,
};
