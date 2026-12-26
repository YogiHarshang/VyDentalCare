import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            <section id="footer" className="py-5 bg-dark">
                <div className="container py-2">
                    <div className="row justify-content-between g-4">
                        <div className="col-lg-4">
                            <h3 className="text-primary fw-semibold mb-3">🦷 VY DENTAL CARE</h3>
                            <p className="text-white-50 mb-0">VY Dental Care promises to give the best dental care and treatment
                                possible to our patients.</p>
                        </div>
                        <div className="col-lg-3">
                            <h4 className="text-white fw-bold mb-3">Navigation</h4>
                            <div className="d-flex flex-column gap-2">
                                <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
                                <Link to="/aboutus" className="text-white-50 text-decoration-none">About Us</Link>
                                <Link to="/patientgallery" className="text-white-50 text-decoration-none">Pateint Gallery</Link>
                                <Link to="/contact" className="text-white-50 text-decoration-none">Contact Us</Link>
                                <Link className="text-white-50 text-decoration-none" to="/services">Services</Link>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <h4 className="text-white fw-bold mb-3">Location</h4>
                            <p className="text-white-50 mb-0">203, Gandhinagar Doctor House, Palm Road, Kudasan-Por, Gandhinagar,
                                Gujarat - 382421</p>
                        </div>
                    </div>
                    <hr className="my-4 border-secondary opacity-100" />
                    <div className="d-flex flex-row justify-content-between align-items-center text-white-50">
                        <p>© 2026 VY Dental Care All rights reserved.</p>
                        <div className="d-flex gap-3 mt-2 mt-md-0 fs-6">
                            <a href><i className="bi bi-instagram text-white-50" /></a>
                            <a href><i className="bi bi-facebook text-white-50" /></a>
                            <a href><i className="bi bi-linkedin text-white-50" /></a>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}