import React from 'react';
import Header from "../commoncomp/header";
import Footer from "../commoncomp/footer";
import { Container, Row, Col, Button, Badge, Card, Carousel, Accordion } from 'react-bootstrap';
import { FaTooth, FaTeeth, FaMagic, FaStar } from 'react-icons/fa';

export default function Home() {
    return (
        <>
            <Header />

            <HeroSection />

            <HomeServices />

            <Reviews />

            <FAQ />

            <Footer />
        </>
    );
}

function HeroSection() {
    return (
        <>
            <section id="hero" className="py-5 bg-light">
                <Container className="py-4">
                    <Row className="align-items-center g-5">
                        <Col lg={6}>
                            <Badge
                                bg="primary-subtle"
                                text="primary"
                                className="mb-2 px-3 py-2 rounded-pill fs-6 fw-normal"
                            >
                                Welcome to VY Dental
                            </Badge>
                            <h1 className="display-5 fw-bold text-dark mb-3">
                                Healthy Smiles, Bright Futures
                            </h1>
                            <p className="lead text-muted mb-4">
                                Provide your family with the highest quality dental care in a
                                comfortable and friendly environment. Experienced specialists
                                dedicated to your oral health.
                            </p>
                            <div className="d-flex gap-3">
                               
                                <Button
                                    href="#services"
                                    variant="outline-primary"
                                    size="lg"
                                    className="rounded-pill px-4"
                                >
                                    Our Services
                                </Button>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="bg-primary bg-opacity-10 p-5 rounded-4 text-center">
                                <FaTooth className="text-primary display-1 my-4" />
                                <h3 className="text-primary fw-bold">
                                    State of the Art Dental Clinic
                                </h3>
                                <p className="text-muted">
                                    Equipped with modern dental technology for pain-free treatment.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
}

function HomeServices() {
    return (
        <>
            <section id="services" className="py-5">
                <Container className="py-4">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold text-primary">Our Dental Services</h2>
                        <p className="text-muted fs-4">
                            Comprehensive dental treatments for you and your entire family
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center p-4">
                                <Card.Body>
                                    <FaTeeth className="text-primary fs-1 mb-3" />
                                    <Card.Title className="fw-bold">General Dentistry</Card.Title>
                                    <Card.Text className="text-muted">
                                        Routine dental checkups, cleanings, and cavity fillings to
                                        keep your teeth healthy.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center p-4">
                                <Card.Body>
                                    <FaMagic className="text-primary fs-1 mb-3" />
                                    <Card.Title className="fw-bold">Teeth Whitening</Card.Title>
                                    <Card.Text className="text-muted">
                                        Professional cosmetic whitening treatments to restore your
                                        bright white smile.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center p-4">
                                <Card.Body>
                                    <FaTooth className="text-primary fs-1 mb-3" />
                                    <Card.Title className="fw-bold">Dental Implants</Card.Title>
                                    <Card.Text className="text-muted">
                                        Permanent, natural-looking replacement options for missing
                                        teeth.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <div className="d-flex justify-content-center">
                        <Button
                            href="/services"
                            variant="primary"
                            className="my-4 py-3 px-4 rounded-pill fw-normal fs-5"
                        >
                            Explore More
                        </Button>
                    </div>
                </Container>
            </section>
        </>
    );
}

function Reviews() {
    return (
        <>
            <section id="reviews" className="py-5 bg-light">
                <Container className="py-4">
                    <div className="text-center mb-4">
                        <h2 className="text-primary fw-bold">Our Patients Reviews</h2>
                        <p className="text-muted">True Reviews by Our Satisfied Patients</p>
                    </div>

                    <Carousel
                        variant="dark"
                        indicators={false}
                        className="text-center shadow bg-white py-5 rounded-3"
                    >
                        <Carousel.Item>
                            <div className="text-warning fs-5 mb-3 d-flex justify-content-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>
                            <p className="px-5 mx-auto" style={{ maxWidth: '800px' }}>
                                One of the best dental experiences I've had. Dr. Vijay sir is
                                highly knowledgeable and uses a very patient-friendly approach.
                                The treatment was done perfectly with great attention to detail.
                                The clinic is clean, well-maintained, and staff is supportive. I
                                would definitely recommend this place to anyone.
                            </p>
                            <h2>Dr. Chinmay Rana</h2>
                        </Carousel.Item>

                        <Carousel.Item>
                            <div className="text-warning fs-5 mb-3 d-flex justify-content-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>
                            <p className="px-5 mx-auto" style={{ maxWidth: '800px' }}>
                                Great experience at VY Dental Care. Dr. Vijay Yogi is
                                professional, caring, and dedicated. The treatment was smooth,
                                comfortable, and well explained. Thank you for giving me a
                                confident smile!
                            </p>
                            <h2>Mrs. Kinjal Parmar</h2>
                        </Carousel.Item>

                        <Carousel.Item>
                            <div className="text-warning fs-5 mb-3 d-flex justify-content-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>
                            <p className="px-5 mx-auto" style={{ maxWidth: '800px' }}>
                                Had a great experience at VY Dental Care. The main thing was
                                the genuine guidance from Dr. Vijay Yogi—he explains everything
                                clearly and suggests only what's truly needed. Honest,
                                professional, and very trustworthy. CLEAN HYGIENE AND
                                COMFORTABLE ENVIRONMENT. Highly recommended!
                            </p>
                            <h2>Mr. Dish Patel</h2>
                        </Carousel.Item>
                    </Carousel>
                </Container>
            </section>
        </>
    );
}

function FAQ() {
    return (
        <>
            <section id="faqs" className="py-5">
                <Container className="py-4">
                    <div className="text-center mb-4">
                        <h2 className="text-primary fw-bold">Frequently Asked Questions</h2>
                        <p className="text-muted">Most Asked Questions by Patients</p>
                    </div>

                    <Accordion flush>
                        <Accordion.Item eventKey="0" className="shadow mb-2">
                            <Accordion.Header>
                                Is Braces treatment Just for Kids?
                            </Accordion.Header>
                            <Accordion.Body className="fs-5">
                                No, Braces Treatment is not only for kids, anyone who have
                                Healthy Teeth, Jaw bone and Gums can go for orthodontic
                                treatment.
                            </Accordion.Body>
                        </Accordion.Item>

                        <Accordion.Item eventKey="1" className="shadow mb-2">
                            <Accordion.Header>
                                Is it necessary to remove teeth for Braces Treatment?
                            </Accordion.Header>
                            <Accordion.Body className="fs-5">
                                It depends on problems, Mostly it is prefer not to remove the
                                teeth but only it is remove if it needs to be.
                            </Accordion.Body>
                        </Accordion.Item>

                        <Accordion.Item eventKey="2" className="shadow mb-2">
                            <Accordion.Header>
                                Is there any pain during the Braces Treatment?
                            </Accordion.Header>
                            <Accordion.Body className="fs-5">
                                No, because of modern technology and advanced materials pain is
                                significantly reduced.
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Container>
            </section>
        </>
    );
}