import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import MedicineDetails from "./pages/MedicineDetails";

function App() {
  return (
    <>
      <nav className="navbar navbar-dark bg-info shadow-sm">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold">
            💊 Pharmacy
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/medicines/:id" element={<MedicineDetails />} />
      </Routes>

    </>
  );
}

export default App;