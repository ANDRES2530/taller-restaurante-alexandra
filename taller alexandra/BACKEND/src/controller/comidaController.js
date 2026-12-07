let comidas=require('../models/comida')

class ComidaController{
    guardar=async(req,res)=>{
        let {nombre,descripcion,precio,categoria,imagen,disponible}=req.body
        let respuesta=await comidas.create({
            nombre,
            descripcion,
            precio,categoria,
            imagen,
            disponible: disponible !== undefined ? disponible : true,
            id_usuario: req.usuario.id
        })
        return res.json({
            mensaje:"comida registrado correctamente"
        })
    }
    lista=async(req,res)=>{
       let resp=await comidas.findAll() 
       return res.json({
        respuestas:resp
       })
    }
    buscarId=async(req,res)=>{
        let{id}=req.params
        let busca=await comidas.findByPk(id)
        return res.json({
            respuesta:busca
        })
    }
    actualizar=async(req,res)=>{
        let id=req.params.id
        let {nombre,descripcion,precio,categoria,imagen,disponible,id_usuario}=req.body
        let busca=await comidas.findByPk(id)
        if (busca){
            await busca.update({
                nombre,
                descripcion,
                precio,
                categoria,
                imagen,
                disponible,
                id_usuario
            })
            return res.json({
                mensaje:"comida actualizado",
                registro:busca
            })
        }
    }
    eliminar=async(req,res)=>{
        let id=req.params.id
        let busca=await comidas.findByPk(id)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"comida eliminado",
            })
        }


    }
}
module.exports=ComidaController