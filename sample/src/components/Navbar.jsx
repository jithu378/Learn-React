import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function NavbarFunction() {
    return (
        <Navbar
            expand="lg"
            sticky="top"
            className="bg-dark navbar-dark py-3 shadow"
        >
            <Container fluid>
                {/* Logo */}
                <Navbar.Brand href="/" className="fw-bold fs-4">
                    JB <span className="text-info">DEVS</span>
                </Navbar.Brand>

                {/* Hamburger Toggle */}
                <Navbar.Toggle aria-controls="jb-navbar" />

                {/* Navigation Links */}
                <Navbar.Collapse id="jb-navbar">
                    <Nav className="mx-auto gap-lg-4">
                        <Nav.Link href="/">Home</Nav.Link>
                        <Nav.Link href="/about">About</Nav.Link>
                        <Nav.Link href="/projects">Projects</Nav.Link>
                        <Nav.Link href="/contact">Contact</Nav.Link>
                    </Nav>

                    {/* Profile Button */}
                    <Button
                        variant="info"
                        className="fw-bold px-4 mt-3 mt-lg-0"
                        href="/profile"
                    >
                        Profile
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarFunction;
