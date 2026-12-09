const {Sequelize}=require("sequelize")
require('dotenv').config();

let conexion=new Sequelize(
    process.env.BD_NOMBRE,       
    process.env.BD_USUARIO,      
    process.env.BD_CONTRASENA,   
    {
        host:process.env.BD_SERVIDOR,   
        port:process.env.BD_PUERTO,     
        dialect:process.env.DIALECTO,   
        dialectOptions: {
            allowPublicKeyRetrieval: true
        }
    }
)

module.exports=conexion