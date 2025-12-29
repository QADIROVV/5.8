const {Router} = require("express")
const { getAllAuthors, addAuthor, getOneAuthor, updateAuthor, deleteAuthor, search, updateadmin } = require("../controller/auther.controller")
const authorValidationMiddleware = require("../middleware/author.validation.middleware")
const { authorization, authorization2, authorization3 } = require("../middleware/authorization")


const AuthorRouter = Router()

AuthorRouter.get("/get_all_authors", getAllAuthors)
AuthorRouter.get("/get_one_author/:id", getOneAuthor)
AuthorRouter.get("/search", search)
AuthorRouter.post("/add_author", authorValidationMiddleware, authorization3, addAuthor )
AuthorRouter.put("/update_author/:id", authorization, authorization2, updateAuthor)
AuthorRouter.delete("/delete_author/:id", authorization, authorization2, deleteAuthor)


//super admin 
AuthorRouter.put("/update_user/:id", updateadmin);
module.exports = AuthorRouter