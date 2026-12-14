import "./App.css";
import Content from "./Components/Content.jsx";
import Footer from "./Components/Footer.jsx";
import Header from "./Components/Header.jsx";

function App() {
  let user = { id: 1, name: "don" };
  return (
    <div className="flex flex-col   h-screen">
      <Header user={user}/>
      <Content user={user}/>
      <Footer />
    </div>
  );
}

export default App;
