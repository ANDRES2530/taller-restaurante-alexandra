let usuario=require("../models/usuario")
let comidas=require("../models/comida")
let bcrypt = require('bcrypt');
let jwt = require('jsonwebtoken');
const Usuarios = require("../models/usuario");
require("dotenv").config();

class AccesoController{
    registrarse=async(req,res)=>{
        let {nombre,correo,contrasena}=req.body
        let passencript=await bcrypt.hash(contrasena,10)
        let respuesta=await Usuarios.create({nombre,correo,contrasena:passencript})

       let token=jwt.sign({
            id:respuesta.id,
            correo:correo
        },process.env.TOKEN_SECRET,
        {
            expiresIn:"2h"
        })  


        return res.json({
            Usuario:correo,
            token:token
        })

        
    }
   login=async(req,res)=>{
        let {correo,contrasena}=req.body
        let respuesta=await usuario.findOne({
            where:{
                correo:correo
            }
        })
        let validar=await bcrypt.compare(contrasena,respuesta.contrasena)
        if(validar){
            let token= jwt.sign({
            id:respuesta.id,
            correo:respuesta.correo
        },process.env.TOKEN_SECRET,
        {
            expiresIn:"2h"
        })

        return res.json({
            Usuario:correo,
            token:token
        })
        }
    }
}
module.exports=AccesoController