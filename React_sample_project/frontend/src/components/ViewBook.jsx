import axios from "axios";
import { useEffect, useState } from "react";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";

function ViewBooks(){
    const [useBook, setBook] = useState([])
    const navigate = useNavigate();

    const fetchBooks = async() => {
        try {
            let token = localStorage.getItem("accessToken");
            let result;
            try {
                result = await axios.get(`${BASEURL}/api/book`, 
                    {
                        headers : {
                            Authorization : `Bearer ${token}`
                        }
                    }
                );
            } catch (error) {
                if (error.response?.status !== 401){
                    throw error;
                }
            }

            const refreshResult = await axios.post(`${BASEURL}/api/user/refresh`, 
                {},
                {withCredentials : true}
            );

            token = refreshResult.data.accessToken;
            localStorage.setItem("accessToken", token);
            result = await axios.get(`${BASEURL}/api/book/`,
                {
                    headers : {
                        Authorization : `Bearer ${token}`
                    }
                }
            );

            setBook (result.data);
        }
        catch(error){
            console.log(error);
            localStorage.removeItem("accessToken");
            navigate("/login");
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
                    <img
                        src={`${BASEURL}/${c.image}`}
                        alt={c.book_name}
                        width="150"
                    />
                </div>
            ))}
        </>
    );
}

export default ViewBooks;