import logo from './logo.svg';
import './App.css';

function App() {

  const name = 'Bene'

  const upper = name.toUpperCase()

  return (
    <div className="App">
      <h1>Ola react!</h1>

      <p>meu primeiro programa</p>

      <p>Nome : {name}</p>
      <p>Em maiusculas : {upper}</p>
    </div>
  );
}

export default App;
