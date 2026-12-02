import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    fetch(`http://localhost:8000/api/medicines?search=${encodeURIComponent(search)}&page=${page}`)
      .then((response) => response.json())
      .then((result) => {
        setMedicines(result.data);
        setLastPage(result.last_page);
      });
      
  }, [search, page]);


  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
  }

 return (
  <div className="container py-4">
    <h1 className="mb-4">Pharmacy</h1>

    <input type="text" className="form-control mb-4"
           placeholder="Search by name or active ingredient..."
           value={search} onChange={handleSearch} />

    {medicines.length === 0 && ( <p className="text-muted">No medicines found.</p> )}

    <div className="row g-3">
      {medicines.map((medicine) => (
        <div className="col-12 col-md-6 col-lg-4" key={medicine.id}>
          <div className="card h-100 shadow-sm">
            <div className="card-body">
                <h5 className="card-title">
                    <Link to={`/medicines/${medicine.id}`} className="text-decoration-none">
                        {medicine.commercial_name_en}
                    </Link>
                </h5>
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


      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          className="btn btn-outline-primary" disabled={page === 1}
          onClick={() => setPage(page - 1)}>

          Previous
        </button>

        <span>
          Page {page} of {lastPage}
        </span>

        <button
          className="btn btn-outline-primary" disabled={page === lastPage}
          onClick={() => setPage(page + 1)}>
            
          Next
        </button>
      </div>


  </div>
);
}

export default Home;