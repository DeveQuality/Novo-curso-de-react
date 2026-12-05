import Item from "./Item"

function lista(){
    return(
        <>
            <ul>
                <Item marca='Adidas' ano_lancamento={2004}/>
                <Item marca='Nike' ano_lancamento={2006}/>
                <Item marca='aLo' ano_lancamento='ola'/>
                <Item/>
                <Item/>
            </ul>

        </>
    )
}export default lista