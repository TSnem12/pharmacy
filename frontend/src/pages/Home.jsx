import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState("");
  const [lastPage, setLastPage] = useState(1);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8000/api/medicines?search=${encodeURIComponent(search)}&&route=${encodeURIComponent(form)}&page=${page}`)
      .then((response) => response.json())
      .then((result) => {
        setMedicines(result.data ?? []);
        setLastPage(result.last_page ?? 1);
      });

  }, [search, form, page]);

  useEffect(() => {
    if (search.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    let ignore = false;

    fetch(
      `http://localhost:8000/api/medicines/suggest?q=${encodeURIComponent(search.trim())}`
    )
      .then((response) => response.json())
      .then((result) => {
        if (!ignore) setSuggestions(Array.isArray(result) ? result : []);
      });

    return () => {
      ignore = true;
    };
  }, [search]);

  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
    setShowSuggestions(true);
  }

  function handleForm(e) {
    setForm(e.target.value);
    setPage(1);
  }

  function pickSuggestion(name) {
    setSearch(name);
    setPage(1);
    setShowSuggestions(false);
  }

  return (
    <div className="container py-4">

      <div className="row g-2 mb-4">
        <div className="col-12 col-md-8 position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or active ingredient... (use * for unknown letters)"
            value={search}
            onChange={handleSearch}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
            autoComplete="off"
          />

          {showSuggestions && suggestions.length > 0 && (
            <div
              className="list-group position-absolute w-100 shadow"
              style={{ zIndex: 10 }}
            >
              {suggestions.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  className="list-group-item list-group-item-action d-flex justify-content-between"
                  onMouseDown={() => pickSuggestion(s.commercial_name_en)}
                >
                  <span>{s.commercial_name_en}</span>
                  <small className="text-muted" dir="rtl">
                    {s.commercial_name_ar}
                  </small>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="col-12 col-md-4">
          <select className="form-select" value={form} onChange={handleForm}>
            <option value="">All forms</option>
            <option value="ORAL.SOLID">Tablets / Capsules</option>
            <option value="ORAL.LIQUID">Syrups / Suspensions</option>
            <option value="INJECTION">Injections</option>
            <option value="TOPICAL">Creams / Topical</option>
            <option value="EYE">Eye</option>
            <option value="SPRAY">Sprays</option>
            <option value="VAGINAL">Vaginal</option>
            <option value="RECTAL">Rectal</option>
          </select>
        </div>
      </div>

      {medicines.length === 0 && (<p className="text-muted">No medicines found.</p>)}

      <div className="row g-3">
        {medicines.map((medicine) => (
          <div className="col-12 col-md-6 col-lg-4" key={medicine.id}>

            <Link
              to={`/medicines/${medicine.id}`}
              className="text-decoration-none text-reset"
            >

              <div className="card h-100 shadow-sm medicine-card">
                <div className="card-body">
                  <h5 className="card-title">{medicine.commercial_name_en}</h5>
                  <h6 className="card-subtitle mb-2 text-muted" dir="rtl">
                    {medicine.commercial_name_ar}
                  </h6>
                  <p className="card-text small">{medicine.scientific_name}</p>
                  {medicine.route && (
                    <span className="badge bg-success-subtle text-success-emphasis">
                      {medicine.route}
                    </span>
                  )}

                  <p className="text-muted small mt-2 mb-0">
                    {medicine.manufacturer?.name}
                  </p>
                </div>
                <div className="card-footer fw-bold text-info">{medicine.price_egp} EGP</div>
              </div>
            </Link>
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