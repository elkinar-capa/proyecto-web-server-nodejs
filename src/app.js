
const main = ()=>{
    console.log("aqui comenzaremos el servidor");
}

// Funcion agnostica (autoejecutada asincronica "async") autoconvocada
// Agnóstica porque no tiene nombre
// Autoconovada porque la ejecutamos con los parentesis al final
// ( () => {} )()

(async() => {
    main()
})()
