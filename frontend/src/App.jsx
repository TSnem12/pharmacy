import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MedicineDetails from "./pages/MedicineDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/medicines/:id" element={<MedicineDetails />} />
    </Routes>
  );
}

export default App;