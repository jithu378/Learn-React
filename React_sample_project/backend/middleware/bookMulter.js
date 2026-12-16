// Import Multer to handle file uploads
const multer=require("multer")

// Configure where and how uploaded files are stored
const storage=multer.diskStorage({
    // Set the destination folder for uploaded files
    destination:(req,file,cb)=>{
        cb(null,"uploads/book/")
    },

    // Generate a filename using the current timestamp and original filename
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname)
    }
})

// Create a Multer upload middleware using the storage configuration
const book=multer({storage})

// Export the middleware for use in the book routes
module.exports=book;