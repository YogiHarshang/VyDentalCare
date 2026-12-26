import Header from "../commoncomp/header";
import Footer from "../commoncomp/footer";

export default function AboutUs() {
    return (<>
        <Header />
        <About/>
        <Footer />
    </>);
}

function About() {
    return (<>
        <section class="bg-primary-subtle py-5 " id="about">
            <div class="container py-4">
                <div class="row d-flex flex-row align-items-center justify-content-center">
                    <div class="col-6">
                        <h2 class="text-primary fw-bold fs-1">DR. VIJAY YOGI</h2>
                        <p class="text-muted fs-5">B.D.S M.D.S (Orthodontists)</p>
                    </div>

                    <div class="col-6">
                        <p class="text-muted fs-5">Hi, I’m Dr. Vijay Yogi (BDS, MDS Orthodontics). A great smile is more
                            than just aesthetics—it’s about confidence, function, and long-term oral health. As a specialist
                            in orthodontics, I tailor every treatment plan to fit your unique goals, offering the latest in
                            clear aligners, modern braces, and corrective care. I welcome you to our clinic, where your
                            comfort, care, and dream smile come first.</p>
                        <p class="text-muted fs-5">We believe that orthodontic care should be a positive, life-changing
                            experience. Every patient receives a thorough initial consultation where we explain your options
                            in detail, answer all your questions, and design a treatment pathway that fits your lifestyle
                            and personal goals. From your very first appointment to the day your braces or aligners come
                            off, our primary focus is giving you a healthy, functional bite and a radiant smile you will be
                            proud to share.</p>
                    </div>

                </div>
            </div>
        </section>
    </>);
}