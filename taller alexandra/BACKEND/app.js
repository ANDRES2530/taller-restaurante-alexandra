const express=require('express')
const cors=require('cors')
let route=require('./src/Routers/UsuarioRouter')
let routes=require('./src/Routers/ComidaRouter')
let router=require('./src/Routers/AccesoRouter')

require('dotenv').config();
PORT=process.env.PORT

let app=express()
app.use(express.json())
app.use(cors())

app.use('/api',router)
app.use('/api',routes)
app.use('/api',route)



app.listen(PORT,()=>{
    console.log("Servidor ejecutándose correctamente en el puerto "+PORT)
})