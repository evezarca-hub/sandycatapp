import { BrowserRouter, Routes, Route } from "react-router-dom";
import Servicios from "./pages/Servicios";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/servicios" element={<Servicios />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
