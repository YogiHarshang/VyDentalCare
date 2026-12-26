import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-light">
                <div className="container-fluid ">
                    <Link className="navbar-brand text-primary fw-bold" to="/">
                        🦷 VY DENTAL CARE
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-auto">
                            <Link className="nav-link active fw-bold" aria-current="page" to="/">Home</Link>
                            <Link className="nav-link fw-bold" to="/aboutus">About Us</Link>
                            <Link className="nav-link fw-bold" to="/patientgallery">Patient Gallery</Link>
                            <Link className="nav-link fw-bold" to="/contact">Contact Us</Link>
                            <Link className="nav-link fw-bold" to="/services">Services</Link>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    );
}