let usuario=require('../models/usuario')

class UsuarioController{
    guardar=async(req,res)=>{
        let {nombre,contrasena,correo,}=req.body
        let respuesta=await usuario.create({nombre,contrasena,correo})
        return res.json({
            mensaje:"usuario registrado correctamente"
        })
    }
    lista=async(req,res)=>{
       let resp=await usuario.findAll() 
       return res.json({
        respuestas:resp
       })
    }
    buscarId=async(req,res)=>{
        let{id}=req.params
        let busca=await usuario.findByPk(id)
        return res.json({
            respuesta:busca
        })
    }
    actualizar=async(req,res)=>{
        let id=req.params.id
        let {nombre,contrasena,correo}=req.body
        let busca=await usuario.findByPk(id)
        if (busca){
            await busca.update({
                nombre,
                correo,
                contrasena
            })
            return res.json({
                mensaje:"usuario actualizado",
                registro:busca
            })
        }
    }
    eliminar=async(req,res)=>{
        let id=req.params.id
        let busca=await usuario.findByPk(id)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"usuario eliminado",
            })
        }


    }
}
module.exports=UsuarioController