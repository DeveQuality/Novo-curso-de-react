import styles from './Pessoa_Dados.module.css'


function Pessoa_Dados({name , idade ,profissao}){
    return(
        <div className={styles.container}>
            <h2>Nome : {name}</h2>
            <h3>Idade : {idade}</h3>
            <h4>Profissao : {profissao}</h4>

        </div>
    )
}
export default Pessoa_Dados