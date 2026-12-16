import axios from "axios";
import { useEffect, useState } from "react";
import { BASEURL } from "../config";

function Books(){
    const [useBook, setBook] = useState([])

    const fetchBooks = async() => {
        try {
            const token = localStorage.getItem("accessToken");
            const result = await axios.get(`${BASEURL}/api/book`, {
                headers : {
                    Authorization : `Bearer ${token}`
                }
            })

            setBook (result.data.data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <>
        <p>home page</p>
            {useBook.map((c) => (
                <div key={c._id}>
                    <p>Book Name: {c.book_name}</p>
                    <p>Book Price: {c.book_price}</p>
                    <p>Stock: {c.stock}</p>
                </div>
            ))}
        </>
    );
}

export default Books;