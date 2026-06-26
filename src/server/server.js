const express = require('express')
const path = require('path') //para leer las carpetas

const startServer = (options) => {
    const { port, public_path = 'public'} = options
    
    const app = express()

    // Para usar middlewares se usa la palabr use
    app.use(express.static(public_path)) //contenido estático que ponemos disponible

    // get para peticiones 
    app.get('/', (req, res)=>{
        const indexPath= path.join(__dirname + `../../../${public_path}/index.html`)
        res.sendFile(indexPath)
    })

    app.listen(port, ()=>{
        console.log(`Escuchando en el puerto ${port}`);
    })

}

module.exports = {
    startServer
}