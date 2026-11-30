import { useState, useEffect } from "react";

function App() {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/medicines")
      .then((response) => response.json())
      .then((result) => setMedicines(result.data));
  }, []);

 return (
  <div className="container py-4">
    <h1 className="mb-4">Pharmacy</h1>

    <div className="row g-3">
      {medicines.map((medicine) => (
        <div className="col-12 col-md-6 col-lg-4" key={medicine.id}>
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{medicine.commercial_name_en}</h5>
              <h6 className="card-subtitle mb-2 text-muted" dir="rtl">
                {medicine.commercial_name_ar}
              </h6>
              <p className="card-text">{medicine.scientific_name}</p>
              <p className="text-muted small mb-0">
                {medicine.manufacturer?.name}
              </p>
            </div>
            <div className="card-footer fw-bold">{medicine.price_egp} EGP</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}

export default App;