import Footer from "../commoncomp/footer";
import Header from "../commoncomp/header";
import { Container, Carousel } from "react-bootstrap";

export default function PatientGallery() {
    return (
        <>
            <Header />
            <Gallery />
            <Footer />
        </>
    );
}

function Gallery() {
    const images = [1, 2, 3, 4, 5, 6, 7];

    return (
        <section id="carousel" className="py-5">
            <Container>
                <div className="text-center mb-4">
                    <h2 className="text-primary fw-bold">Patient Gallery</h2>
                    <p className="text-muted fs-4">Before &amp; After Treatment Results</p>
                </div>

                <Carousel
                    fade
                    variant="dark"
                    className="mx-auto shadow-lg rounded-4 overflow-hidden bg-primary-subtle"
                    style={{ maxWidth: 1000 }}
                >
                    {images.map((num) => (
                        <Carousel.Item key={num}>
                            <img
                                src={`/images/pic${num}.jpeg`}
                                className="d-block w-100"
                                style={{ height: 550, objectFit: "contain" }}
                                alt={`Patient treatment ${num}`}
                            />
                        </Carousel.Item>
                    ))}
                </Carousel>
            </Container>
        </section>
    );
}