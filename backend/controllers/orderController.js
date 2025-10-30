// controllers/orderController.js
const Order = require('../models/Order');
const Product = require('../models/Product');

exports.previewOrder = async (req, res) => {
  try {
    const { items, deliveryDetails, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    if (!deliveryDetails || !deliveryDetails.name || !deliveryDetails.mobile || !deliveryDetails.address) {
      return res.status(400).json({ message: 'Delivery details are incomplete' });
    }
    if (!paymentMethod) {
      return res.status(400).json({ message: 'Payment method is required' });
    }

    let itemsWithPrice = [];
    let itemsTotal = 0;

    for (const it of items) {
      const product = await Product.findById(it.productId);
      if (!product) {
        return res.status(400).json({ message: `Product not found: ${it.productId}` });
      }
      const price = product.price;
      const quantity = it.quantity;
      const itemTotal = price * quantity;
      itemsWithPrice.push({
        productId: product._id,
        name: product.name,
        price,
        quantity,
        itemTotal
      });
      itemsTotal += itemTotal;
    }

    const shippingCost = 50;  // or some logic based on address
    const totalAmount = itemsTotal + shippingCost;

    res.status(200).json({
      items: itemsWithPrice,
      itemsTotal,
      shippingCost,
      totalAmount,
      deliveryDetails,
      paymentMethod
    });
  } catch (err) {
    console.error('previewOrder error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.placeOrder = async (req, res) => {
  try {
    const { items, deliveryDetails, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    if (!deliveryDetails || !deliveryDetails.name || !deliveryDetails.mobile || !deliveryDetails.address) {
      return res.status(400).json({ message: 'Delivery details are incomplete' });
    }
    if (!paymentMethod) {
      return res.status(400).json({ message: 'Payment method is required' });
    }

    // recalc
    let itemsWithPrice = [];
    let itemsTotal = 0;

    for (const it of items) {
      const product = await Product.findById(it.productId);
      if (!product) {
        return res.status(400).json({ message: `Product not found: ${it.productId}` });
      }
      const price = product.price;
      const quantity = it.quantity;
      itemsWithPrice.push({
        productId: product._id,
        name: product.name,
        price,
        quantity
      });
      itemsTotal += price * quantity;
    }

    const shippingCost = 50;
    const totalAmount = itemsTotal + shippingCost;

    const status = paymentMethod === 'CashOnDelivery' ? 'Pending' : 'Paid';

    const newOrder = await Order.create({
      user: req.user._id,
      items: itemsWithPrice,
      deliveryDetails,
      paymentMethod,
      shippingCost,
      totalAmount,
      status
    });

    res.status(201).json({ message: 'Order placed successfully', order: newOrder });
  } catch (err) {
    console.error('placeOrder error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

