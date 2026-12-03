import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'

function Projects() {

    const projects = [
        {
            title: "SuperMart",
            description: "A supermarket management system with integrated online shopping.",
            tech: "Python, Django, SQLite",
            link: "https://github.com/jithu378/SuperMarket_Management_System"
        },
        {
            title: "TravelAura",
            description: "A tourism management platform for exploring and managing travel services.",
            tech: "HTML, CSS, JavaScript, PHP, MySQL",
            link: "#"
        },
        {
            title: "MindFlip",
            description: "An interactive memory card game designed to challenge memory and concentration.",
            tech: "HTML, CSS, JavaScript",
            link: "https://mindflip-memory-game.vercel.app/"
        }
    ]

    return (

        <Container className="py-5" id="projects">

            {/* Heading */}
            <div className="text-center mb-5">

                <h2 className="fw-bold">
                    Our <span className="text-info">Projects</span>
                </h2>

                <p className="text-secondary">
                    Explore some of our development work.
                </p>

            </div>

            {/* Project Cards */}
            <Row className="g-4">

                {projects.map((project, index) => (

                    <Col md={6} lg={4} key={index}>

                        <Card className="h-100 border-0 shadow-sm">

                            <Card.Body className="p-4">

                                <Card.Title className="fw-bold">
                                    {project.title}
                                </Card.Title>

                                <Card.Text className="text-secondary">
                                    {project.description}
                                </Card.Text>

                                <p className="text-info small fw-semibold">
                                    {project.tech}
                                </p>

                                <Button
                                    variant="outline-info"
                                    href={project.link}
                                    target="_blank"
                                    disabled={project.link === "#"}
                                >
                                    View Project
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

        </Container>

    )

}

export default Projects