function Form(){
    function cadastrarUsuario(event){
        event.preventDefault()
        console.log('cadastrado')
    }

    return(
        <>
            <h1>Meu cadastro : </h1>

            <form onSubmit={cadastrarUsuario}>
                <div>
                    <input type="text" placeholder="Digite o deu nome"/>
                </div>
                <div>
                    <input type="submit" value="cadastrar"/>
                </div>
            </form>
        </>
    )
}
export default Form