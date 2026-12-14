## Functional Comoponet;

1. The name of the component must start with capital letter
2. It should return exactly 1 (one) value

## Example;

```JavaScript
function Header() {
  return (
    <header className="bg-blue-400 text-center p-2">
      Learn React
    </header>
  );
}
export default Header;
```

```JavaScript
function Content() {
  return (
    <main className="flex flex-1 items-center justify-center bg-amber-100">
      Basic Component
    </main>
  );
} 
export default Content;
```

```JavaScript
class Footer extends React.Component {
  render() {
    return (
      <footer className="bg-blue-400 text-center">
        <h2>Footer</h2>
      </footer>
    );
  }
} 
export default Footer;
```

```JavaScript
import "./App.css";
import Content from "./components/Content";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Content />
      <Footer />
    </div>
  );
} 
export default App;
```
