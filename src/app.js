const { envs } = require('./config/env')
const { startServer } = require('./server/server') 

const main = ()=>{
    console.log("AQUI COMIENZA EL SERVIDOR");
    // console.log(envs);

    startServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

// Funcion agnostica (autoejecutada asincronica "async") autoconvocada
// Agnóstica porque no tiene nombre
// Autoconovada porque la ejecutamos con los parentesis al final
// ( () => {} )()

(async() => {
    main()
})()
