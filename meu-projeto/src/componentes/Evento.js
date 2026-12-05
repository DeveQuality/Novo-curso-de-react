function Evento({numero}){

    function clicado(){
        /* console.log('Botao clicado') */
        console.log('clicado' , {numero})
    }
    return(
        <>
            <p>Clica no botao abaixo</p>
            <button onClick={clicado}>
                Enviar
            </button>
        </>
    )
}
export default Evento