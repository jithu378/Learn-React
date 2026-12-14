import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Footer() {
    return (
        <footer className="bg-dark text-white mt-5 pt-5 pb-3">
            <Container fluid className="px-4 px-md-5">
                <Row className="gy-4 pb-4">
                    {/* Brand */}
                    <Col xs={12} md={5}>
                        <h2 className="fw-bold">
                            JB <span className="text-info">DEVS</span>
                        </h2>

                        <p className="text-secondary">
                            Building ideas into digital experiences.
                        </p>
                    </Col>

                    {/* Quick Links */}
                    <Col xs={6} md={3}>
                        <h5 className="fw-bold mb-3">Quick Links</h5>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="/" className="text-secondary text-decoration-none">
                                    Home
                                </a>
                            </li>

                            <li className="mb-2">
                                <a
                                    href="/about"
                                    className="text-secondary text-decoration-none"
                                >
                                    About
                                </a>
                            </li>

                            <li className="mb-2">
                                <a
                                    href="/projects"
                                    className="text-secondary text-decoration-none"
                                >
                                    Projects
                                </a>
                            </li>

                            <li className="mb-2">
                                <a
                                    href="/contact"
                                    className="text-secondary text-decoration-none"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </Col>

                    {/* Social Links */}
                    <Col xs={6} md={4}>
                        <h5 className="fw-bold mb-3">Connect With Us</h5>

                        <a
                            href="https://github.com/jithu378"
                            target="_blank"
                            rel="noreferrer"
                            className="d-block text-secondary text-decoration-none mb-2"
                        >
                            GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/jithu-biju-/"
                            target="_blank"
                            rel="noreferrer"
                            className="d-block text-secondary text-decoration-none mb-2"
                        >
                            LinkedIn
                        </a>
                    </Col>
                </Row>

                {/* Copyright */}
                <div className="border-top border-secondary pt-3 text-center">
                    <p className="text-secondary small mb-0">
                        © 2026 JB Devs. All Rights Reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
