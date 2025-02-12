import StartScreen from './components/StartScreen';
import Terminal from './components/Terminal';

function App() {
  const hasBooted = localStorage.getItem('hasBooted') === 'true';

  return <main>{!hasBooted ? <StartScreen /> : <Terminal />}</main>;
}

export default App;
