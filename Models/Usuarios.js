const mongoose = require('mongoose');
const {Schema} = mongoose;

const UsuariosSchema = new Schema({
    name: {type:String, required: true},
    lastname: {type:String, required: true},
    email: {type:String, required: true},
    phone_number: {type:Number, required: true}

});

module.exports = mongoose.model('Usuario', UsuariosSchema);