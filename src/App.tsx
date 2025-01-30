import StartScreen from "./components/StartScreen";
import Terminal from "./components/Terminal";

function App() {
  const hasBooted = localStorage.getItem("hasBooted") === "true";

  console.log(hasBooted);

  return <>{!hasBooted ? <StartScreen /> : <Terminal />}</>;
}

export default App;
