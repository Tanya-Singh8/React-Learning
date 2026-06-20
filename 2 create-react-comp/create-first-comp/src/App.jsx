import Hello from "./Hello";
import KgButton from "./KgButton"; //without importation we can't use
import Random from "./Random";

function App() {
  return (
    <div>
      <h1>Hello World</h1>
      <KgButton />
      <Hello/>
      <Random/>
      <Random/>
      <Random/>
      <Random/>
      <Random/>
    </div>
  );
}

export default App;