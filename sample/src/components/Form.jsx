import { useState } from "react";

const Content = () => {

    const [data, setData] = useState({ name: "", age: "" });

    const change = (e) => {

        let name = e.target.name;

        let value = e.target.value;

        setData({ ...data, [name]: value });
    };

    const fetch = (e) => {

        e.preventDefault();

        console.log(data);
    };

    return (
        <>
            {/* Displaying the current name and age on the webpage */}
            <p>Name: {data.name}</p>
            <p>Age: {data.age}</p>

            {/* Calling fetch function when the form is submitted */}
            <form onSubmit={fetch}>

                {/* Input field for entering name */}
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={change}
                />

                {/* Input field for entering age */}
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    onChange={change}
                />

                {/* Submitting the form */}
                <button type="submit">Submit</button>

            </form>
        </>
    );
};

export default Content;