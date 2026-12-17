import { useState } from "react";
import axios from "axios";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
function Login() {
    
    const navigate = useNavigate();
        // Create a state variable to store user registration details
        // setUser is used to update the user state
        let [user, setUser] = useState({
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
                    `${BASEURL}/api/user/login`,
                    user,
                    {withCredentials : true}
                );

                localStorage.setItem("accessToken",res.data.accessToken)
    
                // Display the response received from the backend
                console.log(res.data);
                navigate("/viewBooks")
    
            }
            catch (error) {
    
                // Display the backend error response or general error message
                console.log(error.response?.data || error.message);
    
            }
        };
    
    return (
        <>
            {/* Registration form */}
            <form onSubmit={sendData}>

                <p>Login Form</p>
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
export default Login;