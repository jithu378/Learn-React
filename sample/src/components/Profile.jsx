import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";

function Profile() {
    return (
        <Container className="py-5" id="profile">
            <Row className="justify-content-center">
                <Col md={9} lg={8}>
                    <Card className="border-0 shadow-sm overflow-hidden">
                        <Row className="g-0 align-items-center">
                            {/* Profile Image */}
                            <Col md={4} className="text-center p-4">
                                <img
                                    src="https://placehold.co/200x200?text=JB"
                                    alt="Jithu Biju"
                                    className="img-fluid rounded-circle"
                                    style={{
                                        width: "180px",
                                        height: "180px",
                                        objectFit: "cover",
                                    }}
                                />
                            </Col>

                            {/* Profile Details */}
                            <Col md={8}>
                                <Card.Body className="p-4">
                                    <Badge bg="info" text="dark" className="mb-3">
                                        Developer Profile
                                    </Badge>

                                    <h2 className="fw-bold">Jithu Biju</h2>

                                    <h5 className="text-info mb-3">Full-Stack Developer</h5>

                                    <p className="text-secondary">
                                        BCA Graduate and aspiring Full-Stack Developer passionate
                                        about building modern web applications and exploring new
                                        technologies.
                                    </p>

                                    <p className="text-secondary">
                                        Interested in React, Node.js, Express.js and MongoDB.
                                    </p>

                                    {/* Skills */}
                                    <div className="mb-4">
                                        <Badge bg="secondary" className="me-2 mb-2">
                                            React
                                        </Badge>
                                        <Badge bg="secondary" className="me-2 mb-2">
                                            Node.js
                                        </Badge>
                                        <Badge bg="secondary" className="me-2 mb-2">
                                            Express.js
                                        </Badge>
                                        <Badge bg="secondary" className="me-2 mb-2">
                                            MongoDB
                                        </Badge>
                                    </div>

                                    {/* Buttons */}
                                    <div className="d-flex gap-2 flex-wrap">
                                        <Button
                                            variant="info"
                                            href="https://github.com/jithu378"
                                            target="_blank"
                                        >
                                            GitHub
                                        </Button>

                                        <Button
                                            variant="outline-info"
                                            href="https://www.linkedin.com/in/jithu-biju-/"
                                            target="_blank"
                                        >
                                            LinkedIn
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Profile;
