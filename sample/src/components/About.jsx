import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'

function About() {

    return (

        <Container className="py-5" id="about">

            {/* Heading */}
            <div className="text-center mb-5">

                <h2 className="fw-bold">
                    About <span className="text-info">JB Devs</span>
                </h2>

                <p className="text-secondary">
                    Turning ideas into meaningful digital experiences.
                </p>

            </div>

            <Row className="align-items-center g-4">

                {/* About Content */}
                <Col md={6}>

                    <h3 className="fw-bold mb-3">
                        Building Digital Experiences
                    </h3>

                    <p className="text-secondary">
                        JB Devs is a development brand focused on creating
                        modern, creative and user-friendly digital solutions.
                    </p>

                    <p className="text-secondary">
                        We believe in combining creativity, technology and
                        innovation to transform ideas into practical solutions.
                    </p>

                    <p className="text-secondary">
                        From web applications to interactive experiences,
                        every project is an opportunity to learn, build
                        and innovate.
                    </p>

                </Col>

                {/* Highlights */}
                <Col md={6}>

                    <Row className="g-3">

                        <Col xs={6}>
                            <Card className="h-100 text-center border-0 shadow-sm p-3">
                                <h2 className="text-info fw-bold">01</h2>
                                <h6 className="fw-bold">Creativity</h6>
                                <p className="text-secondary small mb-0">
                                    Unique ideas and designs.
                                </p>
                            </Card>
                        </Col>

                        <Col xs={6}>
                            <Card className="h-100 text-center border-0 shadow-sm p-3">
                                <h2 className="text-info fw-bold">02</h2>
                                <h6 className="fw-bold">Innovation</h6>
                                <p className="text-secondary small mb-0">
                                    Exploring new technologies.
                                </p>
                            </Card>
                        </Col>

                        <Col xs={6}>
                            <Card className="h-100 text-center border-0 shadow-sm p-3">
                                <h2 className="text-info fw-bold">03</h2>
                                <h6 className="fw-bold">Development</h6>
                                <p className="text-secondary small mb-0">
                                    Building practical solutions.
                                </p>
                            </Card>
                        </Col>

                        <Col xs={6}>
                            <Card className="h-100 text-center border-0 shadow-sm p-3">
                                <h2 className="text-info fw-bold">04</h2>
                                <h6 className="fw-bold">Growth</h6>
                                <p className="text-secondary small mb-0">
                                    Learning and improving.
                                </p>
                            </Card>
                        </Col>

                    </Row>

                </Col>

            </Row>

        </Container>

    )

}

export default About