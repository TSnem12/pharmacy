function Footer() {
    return (
        <footer className="site-footer" data-surface="dark">
            <div className="shell">


                <div className="footer-columns">
                    <div className="footer-columns__identity">
                        <span className="logo logo--light">
                            <span className="logo__mark" aria-hidden="true">Rx</span>
                            <span className="logo__name">Pharmacy</span>
                        </span>
                        <p className="footer-columns__description">
                            A reference tool for pharmacists: search medicines, compare prices
                            and find alternatives with the same active ingredient.
                        </p>
                    </div>
                </div>

                <div className="footer-legal">
                    <p className="footer-legal__statement">
                        This site is a reference tool. Prices and data come from a public
                        dataset and may be out of date. Always verify with the official
                        source and use professional judgment.
                    </p>

                    <div className="footer-legal__meta">
                        <p className="footer-legal__copyright">
                            &copy; {new Date().getFullYear()} Rx Pharmacy. All rights reserved. &bull; Distributed by{" "} <a href="https://themewagon.com" target="_blank" style={{ textDecoration: "underline", fontWeight: "bold" }}>ThemeWagon</a>.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

