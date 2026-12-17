const book=require("../models/bookModel")

const getBooks=(async(req,res)=>{
    let data=await book.find()
    // Check whether data was returned
    if(!data){
        let error=new Error("No data to fetch!!")
        error.statusCode=404
        throw error
    }
    res.status(200).json(data)
    // res.status(200).json({data})
})

const addBook=(async(req,res)=>{
    let{bookname,bookprice,stock}=req.body
    // Check whether all required fields are provided
    if(!bookname || !bookprice || !stock){
        let error=new Error("All values are requied")
        error.statusCode=400
        throw error
    }
    // Build the image path using the uploaded file's name
    let image=`/uploads/book/${req.file.filename}`
    // Intended check for a missing image
    if(!image){
        let error=new Error("No image is uploaded")
        error.statusCode=404
        throw error
    }
     // Create and save a new book document in MongoDB
    let data=await book.create({
        book_name:bookname,
        book_price:bookprice,
        stock:stock,
        image:image
    })
    res.status(200).json({data})
})

// GET one book using its ID
const getOneBook =(async(req,res)=>{
    // Find the book whose ID matches the route parameter
    let data=await book.findById(req.params.id)
    if(!data){
        let error=new Error("No data!!!")
        error.statusCode=404
        throw error
    }
    res.status(200).json({data})
    // res.status(200).json(data)
})

// update an existing book
const updateBook=(async(req,res)=>{
    let{bookname,bookprice,stock}=req.body
    // Check whether all required fields are provided
    if(!bookname || !bookprice || !stock){
        let error=new Error("All values are requied")
        error.statusCode=400
        throw error
    }
    // Find the existing book by ID
    let books=await book.findById(req.params.id)
    if(!books){
        // Return an error if the book does not exist
        let error=new Error("No book to update!!")
        error.statusCode=404
        throw error
    }
    // Update the book's fields
    books.book_name=bookname;
    books.book_price=bookprice;
    books.stock=stock;
    // Replace the image path only if a new file was uploaded
    if(req.file){
        books.image=`/uploads/book/${req.file.filename}`
    }
    await books.save() // Save the updated document
    res.status(200).json({
        massage:"Updated successfully",
        data:books
    })
})

// DELETE a book using its ID
const deleteBook=(async(req,res)=>{
    let data=await book.findByIdAndDelete(req.params.id)
    if(!data){
        // Return an error if no matching book was found
        let error=new Error("No book to delete!!")
        error.statusCode=404
        throw error
    }
    res.status(200).json({
        massage:"Book deleted succussfully"
    })
})

// Export the controller functions so the router can use them
module.exports = {
    getBooks,
    addBook,
    getOneBook,
    updateBook,
    deleteBook
};