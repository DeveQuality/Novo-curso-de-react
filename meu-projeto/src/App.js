import logo from './logo.svg';
import './App.css';
import HelloWord from './componentes/HelloWord';
import Botao from './componentes/Botao';

function App() {

  const name = 'Bene'

  const upper = name.toUpperCase()

  return (
    <div className="App">
      <h1>Ola react!</h1>

      <p>meu primeiro programa</p>

      <p>Nome : {name}</p>
      <p>Em maiusculas : {upper}</p>

      <HelloWord/>
      <Botao/>
    </div>
  );
}

export default App;
