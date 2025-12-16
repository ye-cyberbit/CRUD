

const Producto = require('../Models/productos');
 const productoCtrl = {};
 
// consultar productos
 productoCtrl.getProductos = async (req, res) => {
     const productos = await Producto.find();
     res.json(productos);   
}                    
 
 // Crear productos
 
 productoCtrl.createProductos = async (req, res) => { 
    const productos = new Producto(req.body);
    await productos.save();    
    res.json({
        'status': 'Producto creado con exito'
    });
 }

 //Conseguir un único producto
 productoCtrl.getUnicoProducto = async (req, res) => {     
     const productoUnico = await Producto.findById(req.params.id); 
     res.json(productoUnico);
 }
 
 //Actualizar producto
 productoCtrl.editarProducto = async (req, res) =>  {
     const { id } = req.params; 
     const productoEdit = {  
         name: req.body.name,
         description: req.body.description,
         price: req.body.price
     };
     await Producto.findByIdAndUpdate(id, {$set: productoEdit}, {new:  true}); 
     res.json({status: 'Producto Actualizado con exito'});
 }

 // Eliminar producto 
 productoCtrl.eliminarProducto= async (req, res) => {
     await Producto.findByIdAndDelete(req.params.id);
     res.json({status: 'Producto Eliminado'})};

     module.exports = productoCtrl;