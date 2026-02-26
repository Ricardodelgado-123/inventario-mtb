const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.getProducts = async (req, res) => {
    try { res.json(await Product.find()); } 
    catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateProduct = async (req, res) => {
    try { res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })); } 
    catch (error) { res.status(400).json({ error: error.message }); }
};

exports.deleteProduct = async (req, res) => {
    try { 
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Eliminado' }); 
    } catch (error) { res.status(500).json({ error: error.message }); }
};

