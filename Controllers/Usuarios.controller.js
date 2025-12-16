

const Usuario = require('../Models/Usuarios');
 const usuarioCtrl = {};
 
 
 //Obtener todos los usuarios
 usuarioCtrl.getUsuarios = async (req, res) => {
     const usuarios = await Usuario.find();
     res.json(usuarios);   
}                    
 
 // Crear usuarios
 
 usuarioCtrl.createUsuarios = async (req, res) => { 
    const usuario = new Usuario(req.body);
    await usuario.save();    
    res.json({
        'status': 'Usuario creado'
    });
 }

 //Conseguir un único usuario 
 usuarioCtrl.getUnicoUsuario = async (req, res) => {     
     const usuarioUnico = await Usuario.findById(req.params.id); 
     res.json(usuarioUnico);
 }
 
 //Actualizar usuario
 usuarioCtrl.editarUsuario = async (req, res) =>  {
     const { id } = req.params; 
     const usuarioEdit = {  
         name: req.body.name,
         lastname: req.body.lastname,
         email: req.body.email,
         phone_number: req.body.phone_number
     };
     await Usuario.findByIdAndUpdate(id, {$set: usuarioEdit}, {new:  true}); 
     res.json({status: 'Usuario Actualizado'});
 }

 // Eliminar usuario 
 usuarioCtrl.eliminarUsuario = async (req, res) => {
     await Usuario.findByIdAndDelete(req.params.id);
     res.json({status: 'Usuario Eliminado'})};

     module.exports = usuarioCtrl;
