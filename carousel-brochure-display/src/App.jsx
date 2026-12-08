import Carousel from "./components/Carousel/Carousel";
import { Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import "./styles/global.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Carousel />} />
      <Route path="/welcome" element={<Welcome />} />
    </Routes>
  );
}

export default App;