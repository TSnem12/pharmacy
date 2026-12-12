import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="site-header" data-site-header>
            <nav className="site-header__inner" aria-label="Primary">
                <div className="site-header__bar">

                    <Link to="/" aria-label="Pharmacy home">
                        <span className="logo">
                            <span className="logo__mark" aria-hidden="true">Rx</span>
                            <span className="logo__name">Pharmacy</span>
                        </span>
                    </Link>

                    <ul className="primary-nav">
                        <li>
                            <Link to="/" className="nav-link">Medicines</Link>
                        </li>
                    </ul>


                    <div className="header-tools" />
                </div>
            </nav>
        </header>
    );
}

export default Header;