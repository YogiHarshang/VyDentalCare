import 'bootstrap/dist/css/bootstrap.min.css';

export default function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-light">
                <div className="container-fluid ">
                    <a className="navbar-brand text-primary fw-bold" href="#">🦷 VY DENTAL
                        CARE</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-auto">
                            <a className="nav-link active fw-bold" aria-current="page" href="home.html">Home</a>
                            <a className="nav-link fw-bold" href="aboutus.html">About Us</a>
                            <a className="nav-link fw-bold" href="pgallery.html">Patient Gallery</a>
                            <a className="nav-link fw-bold" href="contactus.html">Contact Us</a>
                            <a className="nav-link fw-bold" href="services.html">Services</a>
                            <a className="btn btn-primary rounded-pill" href="#" role="button" data-bs-toggle="modal" data-bs-target="#exampleModal" data-bs-whatever="@mdo">Book Appointment</a>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    );
}