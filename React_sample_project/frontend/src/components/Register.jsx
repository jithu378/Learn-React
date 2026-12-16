// Import useState hook from React to manage component state
import { useState } from "react";
import { BASEURL } from "../config";

// Import Axios to send HTTP requests to the backend API
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Register() {

    const navigate = useNavigate();

    // Create a state variable to store user registration details
    // setUser is used to update the user state
    let [user, setUser] = useState({
        username: "",
        useremail: "",
        userpassword: ""
    });

    // This function executes whenever the user types something in an input field
    const changed = (e) => {

        // Get the name and value of the input field
        let { name, value } = e.target;

        // Update the state with the new input value
        // ...user preserves the existing values
        // [name]: value updates the corresponding field dynamically
        setUser({ ...user, [name]: value });

    };

    // This function executes when the registration form is submitted
    const sendData = async (e) => {

        // Prevent the browser from refreshing the page after form submission
        e.preventDefault();

        try {

            // Send user registration details to the Express backend using POST
            const res = await axios.post(
                `${BASEURL}/api/user/register`,
                user
            );

            // Display the response received from the backend
            console.log(res.data);
            navigate("/login");

        }
        catch (error) {

            // Display the backend error response or general error message
            console.log(error.response?.data || error.message);

        }
    };

    // Display the registration form in the browser
    return (
        <>
            {/* Registration form */}
            <form onSubmit={sendData}>

                <p>Registration Form</p>

                {/* Username input field */}
                <input type="text" name="username" placeholder="Name" onChange={changed}/><br />

                {/* Email input field */}
                <input type="text" name="useremail" placeholder="Email" onChange={changed}/><br />

                {/* Password input field */}
                <input type="text" name="userpassword" placeholder="Password" onChange={changed}/><br />

                {/* Submit button to register the user */}
                <button type="submit">Submit</button>

            </form>
        </>
    );
}

// Export the Register component so it can be used in App.jsx
export default Register;