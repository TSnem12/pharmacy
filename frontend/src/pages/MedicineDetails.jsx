import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";


function MedicineDetails() {
  const { id } = useParams();
  const [medicine, setMedicine] = useState(null);
  const [alternatives, setAlternatives] = useState([]);


  useEffect(() => {
    fetch(`http://localhost:8000/api/medicines/${id}`)
      .then((response) => response.json())
      .then((result) => setMedicine(result));

    fetch(`http://localhost:8000/api/medicines/${id}/alternatives`)
      .then((response) => response.json())
      .then((result) => setAlternatives(result));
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


      <h4 className="mt-5 mb-3">Alternatives (same active ingredient)</h4>

      {alternatives.length === 0 && (<p className="text-muted">No alternatives found.</p>)}

      <div className="list-group">
        {alternatives.map((alt) => (
          <Link
            key={alt.id} to={`/medicines/${alt.id}`}
            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
          >
            <div>
              <div className="fw-bold">{alt.commercial_name_en}</div>
              <small className="text-muted">{alt.manufacturer?.name}</small>
            </div>

            <span className="fw-bold">{alt.price_egp} EGP</span>

          </Link>
        ))}
      </div>

      <p className="text-muted small mt-3">
        Alternatives are matched by active ingredient only. Strength and
        dosage form may differ, so always confirm with a pharmacist.
      </p>

    </div>
  );
}

export default MedicineDetails;