let express = require('express');
let routes = express.Router();
let ComidaController=require("../controller/comidaController");
let verificarToken = require("../milddlewares/verificarTokend");

let comidaController=new ComidaController()
routes.post('/comidas',verificarToken,comidaController.guardar);
routes.get('/comidas',comidaController.lista)
routes.get('/comidas/:id',comidaController.buscarId)
routes.put('/comidas/:id',comidaController.actualizar)
routes.delete('/comidas/:id',comidaController.eliminar)

module.exports = routes; 
