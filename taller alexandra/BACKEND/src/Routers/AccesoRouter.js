const express = require('express');
const router = express.Router();
let AccesoController=require("../controller/AccesoController");

let accesoController=new AccesoController();

router.post('/register',accesoController.registrarse);
router.post('/login',accesoController.login);

module.exports = router;
