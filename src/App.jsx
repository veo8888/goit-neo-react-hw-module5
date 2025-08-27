import { Header } from './components/Header/Header';
import css from './App.module.css';

function App() {
  return (
    <>
      <Header />
      <div className={css.conteiner}>
        <h1>Place to perform the task</h1>
        <hr />
        <h2>Other tasks</h2>
      </div>
    </>
  );
}

export default App;
