import PropTypes from 'prop-types';

function Item({
        marca='Sem nenhum item selecionado' ,       /* criando valores padroes */
        ano_lancamento=0                                 
    }){

    return(
        <>
            <li>{marca} - {ano_lancamento}</li>

        </>
    );
    
    /* Aqui estamos validando a nossa lista */
}
    
Item.propTypes={
    marca : PropTypes.string,
    ano_lancamento : PropTypes.number,
};

export default Item