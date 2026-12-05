import logo from './logo.svg';
import './App.css';
import HelloWord from './componentes/HelloWord';
import Botao from './componentes/Botao';
import DigaOla from './componentes/DigaOla';
import Pessoa_Dados from './componentes/Pessoa_Dados';
import Lista from './componentes/lista'


function App() {

  return (
    <div className="App">

      <HelloWord/>

      <Lista fruta='Ananas' fruta2='Laranja' fruta3='Manga'/>

      <DigaOla  nome="Bernardo"/>         {/* aqui fazemos o uso da propriedade props */}

      <Pessoa_Dados profissao="Developer" name="Flora" idade="25"/>

      <Botao/>

    </div>
  )
}

export default App
