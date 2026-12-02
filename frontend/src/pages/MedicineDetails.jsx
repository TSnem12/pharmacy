import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function MedicineDetails() {
  const { id } = useParams();
  const [medicine, setMedicine] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/medicines/${id}`)
      .then((response) => response.json())
      .then((result) => setMedicine(result));
  }, [id]);

  if (!medicine) {
    return <p className="container py-4">Loading...</p>;
  }

  return (
    <div className="container py-4">
      <Link to="/">&larr; Back to list</Link>

      <div className="card shadow-sm mt-3">
        <div className="card-body">
          <h2>{medicine.commercial_name_en}</h2>
          <h5 className="text-muted" dir="rtl">
            {medicine.commercial_name_ar}
          </h5>

          <p className="mt-3 mb-1">
            <strong>Active ingredient:</strong> {medicine.scientific_name}
          </p>
          <p className="mb-1">
            <strong>Manufacturer:</strong> {medicine.manufacturer?.name}
          </p>
          <p className="mb-1">
            <strong>Class:</strong> {medicine.drug_class}
          </p>
          <p className="mb-1">
            <strong>Route:</strong> {medicine.route}
          </p>
          <p className="fs-4 fw-bold mt-3 mb-0">{medicine.price_egp} EGP</p>
        </div>
      </div>
    </div>
  );
}

export default MedicineDetails;