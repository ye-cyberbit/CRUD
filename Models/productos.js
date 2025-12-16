const mongoose = require('mongoose');
const {Schema} = mongoose;

const ProductosSchema = new Schema({
    name: {type:String, required: true},
    description: {type:String, required: true},
    price: {type:Number, required: true},

});

module.exports = mongoose.model('Producto', ProductosSchema);