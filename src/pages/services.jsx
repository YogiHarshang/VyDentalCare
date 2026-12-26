import Footer from "../commoncomp/footer";
import Header from "../commoncomp/header";

export default function Services() {
    return (<>
        <Header />
        <Service/>
        <Footer />
    </>);
}

function Service() {
    return (<>
        <section id="services" className="py-5">
            <div className="container py-4">
                <div className="text-center mb-5">
                    <h3 className="text-primary fw-bold fs-2">Ours Services</h3>
                    <p className="text-muted fs-4">All the services provided by the Dr. Vijay Yogi</p>
                </div>
                <div className="row g-4">
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/ortho.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold"> Orthodontic Treatment</h5>
                                <p className="card-text text-muted fw-semibold">Corrects misaligned teeth and jaw bite issues
                                    using braces or clear aligners.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/prostho.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold"> Prosthodontics Treatment</h5>
                                <p className="card-text text-muted fw-semibold">Restoring and replacing missing or damaged teeth
                                    using crowns, bridges, dentures, and implants.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/pediatric Dentistry.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold"> Pediatric Treatment</h5>
                                <p className="card-text text-muted fw-semibold">Specialized dental care, growth monitoring, and
                                    preventive treatments tailored specifically for children and teenagers.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/ortho.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold"> Orthodontic Treatment</h5>
                                <p className="card-text text-muted fw-semibold">Corrects misaligned teeth and jaw bite issues
                                    using braces or clear aligners.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/perio.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold"> Periodontics Treatment</h5>
                                <p className="card-text text-muted fw-semibold">Treatment and prevention of gum disease,
                                    protecting the bone structure supporting your teeth for a healthy foundation.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/restrorative.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold">Restorative Dentistry</h5>
                                <p className="card-text text-muted fw-semibold">Repairing damaged, decayed, or fractured teeth
                                    using tooth-colored fillings, crowns, and bonding to restore full strength and
                                    appearance.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/oral.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold">Oral and Maxillofacial Surgery</h5>
                                <p className="card-text text-muted fw-semibold">Restoring missing, misaligned, broken, or
                                    diseased jaw and facial structures using extractions, bone grafting, metal plates, jaw
                                    repositioning, and tumor removals to restore function and appearance.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card shadow-lg border-0 text-center h-100" style={{ width: '18rem' }}>
                            <img src="./images/oral.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title text-primary fw-bold">Emergency  Dental Care</h5>
                                <p className="card-text text-muted fw-semibold">Immediate, urgent treatment for severe pain,
                                    bleeding, infection, or facial trauma to save teeth and prevent dangerous complications.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </>);
}