import Footer from "../commoncomp/footer";
import Header from "../commoncomp/header";

export default function Contact() {
    return (<>
        <Header />
        <ContactUs/>
        <Footer />
    </>);
}

function ContactUs() {
    return (<>
        <section id="contactus" className="bg-light py-5">
            <div className="container py-4">
                <div className="text-center mb-4">
                    <h2 className="text-primary fw-bold fs-2">Contact Us</h2>
                    <p className="text-muted fs-4">Get in Touch With Us</p>
                </div>
                <div className="d-flex flex-row align-items-center justify-content-center">
                    <div className="row">
                        {/* <div className="col-6">
                            <form>
                                <div className="mb-3">
                                    <div className="mb-3">
                                        <label htmlFor className="form-label">Name</label>
                                        <input type="text" className="form-control" id="name" />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor className="form-label">Type Your Query here</label>
                                        <input type="textarea" className="form-control " id="name" />
                                    </div>
                                </div>
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                <div id="emailHelp" className="form-text">We'll never share your email with anyone else.
                                </div>
                                <button type="submit" className="btn btn-primary my-4">Submit Query</button>
                            </form>
                        </div> */}
                        <div className="col-12">
                            <div className="d-flex mb-4">
                                <div className="me-3 fs-3 text-primary">
                                    <i className="fa-solid fa-location-dot" />
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Our Location</h6>
                                    <p className="text-muted mb-0">203, Gandhinagar Doctor House, Palm Road, Kudasan-Por,
                                        Gandhinagar, Gujarat - 382421</p>
                                </div>
                            </div>
                            <div className="d-flex mb-4">
                                <div className="me-3 fs-3 text-primary">
                                    <i className="fa-solid fa-phone" />
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Call Us</h6>
                                    <a href="tel:+91886027972" className="text-decoration-none text-muted">+91 8860 27972</a>
                                </div>
                            </div>
                            <div className="d-flex mb-4">
                                <div className="me-3 fs-3 text-primary">
                                    <i className="fa-solid fa-envelope" />
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Email Us</h6>
                                    <a href="mailto:info@vydentalcare.com" className="text-decoration-none text-muted">vydentalcare.com</a>
                                </div>
                            </div>
                            <div className="d-flex mb-4">
                                <div className="me-3 fs-3 text-primary">
                                    <i className="fa-solid fa-clock" />
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Opening Hours</h6>
                                    <p className="text-muted mb-0">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                    <p className="text-muted mb-0">Sunday: By Appointment</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </>);
}