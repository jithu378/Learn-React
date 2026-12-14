import { useState } from "react";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const Content = () => {
    // Creating a state object to store the user's name and age.
    const [data, setData] = useState({ name: "", age: "" });

    // Executes whenever the user changes an input value.
    const change = (event) => {
        // Getting the input field's name and entered value.
        let name = event.target.name;
        let value = event.target.value;

        // Updating the state while preserving existing properties.
        setData({ ...data, [name]: value });
    };

    // Executes when the user submits the form.
    const handleSubmit = (event) => {
        // Preventing the browser's default form submission.
        event.preventDefault();

        // Displaying the submitted data in the browser console.
        console.log(data);
    };

    return (
        <Container
            fluid
            className="d-flex justify-content-center align-items-center py-5 px-3"
            style={{
                minHeight: "75vh",
                backgroundColor: "#0b1220"
            }}
        >
            <Card
                className="border border-secondary shadow-lg rounded-4 text-light w-100"
                style={{
                    maxWidth: "500px",
                    backgroundColor: "#111c2e"
                }}
            >
                <Card.Body className="p-4 p-md-5">

                    {/* Form Heading */}
                    <div className="text-center mb-4">
                        <h2 className="fw-bold">
                            User <span className="text-info">Details</span>
                        </h2>
                        <p className="text-secondary mb-0">
                            Enter your details below
                        </p>
                    </div>

                    {/* Displaying the current state values. */}
                    <div className="bg-dark rounded-3 p-3 mb-4">
                        <p className="mb-2">
                            <span className="text-info fw-semibold">Name:</span>{" "}
                            {data.name || "Not entered"}
                        </p>
                        <p className="mb-0">
                            <span className="text-info fw-semibold">Age:</span>{" "}
                            {data.age || "Not entered"}
                        </p>
                    </div>

                    {/* User Details Form */}
                    <Form onSubmit={handleSubmit}>

                        {/* Name Input */}
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold">
                                Full Name
                            </Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={data.name}
                                onChange={change}
                                className="bg-dark text-light border-secondary py-2"
                                required
                            />
                        </Form.Group>

                        {/* Age Input */}
                        <Form.Group className="mb-4">
                            <Form.Label className="fw-semibold">
                                Age
                            </Form.Label>
                            <Form.Control
                                type="number"
                                name="age"
                                placeholder="Enter your age"
                                value={data.age}
                                onChange={change}
                                className="bg-dark text-light border-secondary py-2"
                                min="1"
                                required
                            />
                        </Form.Group>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="info"
                            className="w-100 fw-bold py-2"
                        >
                            Submit Details
                        </Button>

                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Content;