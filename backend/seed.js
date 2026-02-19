const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123',
    role: 'user',
  },
];

const products = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 99.99,
    image: '/images/placeholder.png',
    category: 'Electronics',
    stock: 50,
  },
  {
    name: 'Smartphone Case',
    description: 'Durable and stylish smartphone case',
    price: 19.99,
    image: '/images/placeholder.png',
    category: 'Accessories',
    stock: 100,
  },
  {
    name: 'Laptop Stand',
    description: 'Ergonomic laptop stand for better posture',
    price: 49.99,
    image: '/images/placeholder.png',
    category: 'Office',
    stock: 30,
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable bluetooth speaker with premium sound',
    price: 79.99,
    image: '/images/placeholder.png',
    category: 'Electronics',
    stock: 25,
  },
  {
    name: 'USB-C Cable',
    description: 'Fast charging USB-C cable',
    price: 12.99,
    image: '/images/placeholder.png',
    category: 'Accessories',
    stock: 200,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse',
    price: 29.99,
    image: '/images/placeholder.png',
    category: 'Electronics',
    stock: 75,
  },
  {
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness',
    price: 39.99,
    image: '/images/placeholder.png',
    category: 'Office',
    stock: 40,
  },
  {
    name: 'Webcam HD',
    description: 'HD webcam for video calls',
    price: 69.99,
    image: '/images/placeholder.png',
    category: 'Electronics',
    stock: 20,
  },
  {
    name: 'Keyboard Mechanical',
    description: 'RGB mechanical keyboard',
    price: 89.99,
    image: '/images/placeholder.png',
    category: 'Electronics',
    stock: 35,
  },
  {
    name: 'Monitor Stand',
    description: 'Adjustable monitor stand',
    price: 34.99,
    image: '/images/placeholder.png',
    category: 'Office',
    stock: 45,
  },
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('MongoDB Connected...');

    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Data Cleared...');

    const createdUsers = await User.insertMany(users);
    console.log('Users Created...');

    const adminUser = createdUsers[0]._id;

    const sampleProducts = products.map((product) => ({
      ...product,
      user: adminUser,
    }));

    await Product.insertMany(sampleProducts);
    console.log('Products Created...');

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
