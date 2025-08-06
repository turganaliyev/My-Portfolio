import Aside from "./components/Aside/Aside";
import './App.css';
import Layout from "./components/layout/Layout";
const App = () => {
  return (
    <div className="app">
      <Aside />
      <Layout />
    </div>
  )
}
export default App;