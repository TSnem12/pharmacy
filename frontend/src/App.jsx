import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import MedicineDetails from "./pages/MedicineDetails";

function App() {
  return (
    <div className="page">
      <Header />
      <main className="page__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/medicines/:id" element={<MedicineDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;