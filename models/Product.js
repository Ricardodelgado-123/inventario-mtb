const mongoose = require('mongoose');

const mtbProductSchema = new mongoose.Schema({
    nombreArticulo: { type: String, required: true },
    categoria: { type: String, enum: ['Bicicleta', 'Suspensión', 'Transmisión', 'Llantas', 'Accesorios'], required: true },
    marca: { type: String, required: true },
    precio: { type: Number, required: true },
    stock: { type: Number, required: true },
    esTubeless: { type: Boolean, default: false }
});

module.exports = mongoose.model('Product', mtbProductSchema);
