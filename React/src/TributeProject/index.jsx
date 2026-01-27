//Hold Full application
import Header from "./Header/Header";
import MainSection from "./MainSection/MainSection";
function App() {
  return (
    <div
      className=" p-4 w-screen h-screen bg-gray-200 overflow-y-auto bg"
   
    >
      <Header />
      <MainSection />
    </div>
  );
}

//Imported
//in main.jsx
//export it.
export default App;
