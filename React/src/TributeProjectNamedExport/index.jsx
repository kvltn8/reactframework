//Hold Full application
import Header from "./Header/Header";
import Mainsection from "./MainSection/MainSection";
function App() {
  return (
    <div
      className=" p-4 w-screen h-screen bg-amber-100 overflow-y-auto"
   
    >
      <Header />
      <Mainsection />
    </div>
  );
}

//Imported
//in main.jsx
//export it.
export default App;
