const mongoose = require('mongoose');


const productSchema = new mongoose.Schema(
    {
        pid: { type: String, required: true, unique: true },
        P_name: { type: String, required: true },
        price: { type: Number, required: true }
    }
);

module.exports = mongoose.model('Products', productSchema);
