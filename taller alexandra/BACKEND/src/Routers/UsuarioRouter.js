let express=require('express');
let route=express.Router();
let UsuarioController=require('../controller/UsuariosController')

let usuarioController=new UsuarioController()
route.post('/usuario',usuarioController.guardar)
route.get('/usuario',usuarioController.lista)
route.get('/usuario/:id',usuarioController.buscarId)
route.put('/usuario/:id',usuarioController.actualizar)
route.delete('/usuario/:id',usuarioController.eliminar)


module.exports=route 