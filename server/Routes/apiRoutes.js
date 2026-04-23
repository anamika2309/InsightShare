
const express = require("express")
const routes =express.Router()
const multer = require("multer")
const storage = multer.memoryStorage()
// const uploadImg = multer({memoryStorage})
const uploadImg = multer({ storage }); 
uploadImg.array("attachment", 5);

// routes.use(require("../middleware/middleware"))
// // login
const userController =require("../apis/user/userController")
routes.post("/user/login",userController.login)

// routes.use(require("../middleware/middleware"))
routes.post("/user/changepassword",userController.changepassword)

//register
const studentController = require("../apis/student/studentController")
routes.post("/student/add",uploadImg.single("profileimage"), studentController.register)
routes.post("/student/all",studentController.getall)
routes.post("/student/getsingle",studentController.getsingle)
routes.post("/student/pagination",studentController.getpagination)
routes.post("/student/delete",studentController.deleteone)
routes.post("/student/statusupdate",studentController.statusUpdate)
routes.post("/student/update",uploadImg.single("profileimage"),studentController.update)

//course
const courseController = require("../apis/course/courseController")
routes.post("/course/add",uploadImg.single("course_logo"),courseController.add)
routes.post("/course/all",courseController.getall)
routes.post("/course/getsingle",courseController.getsingle)
routes.post("/course/pagination",courseController.getpagination)
routes.post("/course/delete",courseController.deleteone)
routes.post("/course/update",uploadImg.single("course_logo"),courseController.update)
routes.post("/course/statusupdate",courseController.statusUpdate)

//subject
const subjectController = require("../apis/subject/subjectController")
routes.post("/subject/add",uploadImg.single("subject_logo"), subjectController.add)
routes.post("/subject/getall",subjectController.getall)
routes.post("/subject/single",subjectController.getsingle)
routes.post("/subject/pagination",subjectController.getpagination)
routes.post("/subject/delete",subjectController.deleteone)
routes.post("/subject/update",uploadImg.single("subject_logo"),subjectController.update)
routes.post("/subject/statusupdate",subjectController.statusUpdate)


//material
const materialController = require("../apis/material/materialController")
routes.post("/material/add",uploadImg.array('attachment', 5) ,materialController.add)
routes.post("/material/all",materialController.getall)
routes.post("/material/single",materialController.getsingle)
routes.post("/material/pagination",materialController.getpagination)
routes.post("/material/delete",materialController.deleteone)
routes.post("/material/update",uploadImg.array('attachment', 5) ,materialController.update)
routes.post("/material/statusupdate",materialController.statusUpdate)

//playlist
const playlistController = require("../apis/playlist/playlistcontroller")
routes.post("/playlist/add",playlistController.add)
routes.post("/playlist/all",playlistController.getall)
routes.post("/playlist/single",playlistController.getsingle)
routes.post("/playlist/pagination",playlistController.getpagination)
routes.post("/playlist/delete",playlistController.deleteone)
routes.post("/playlist/update",playlistController.update)
routes.post("/playlist/statusupdate",playlistController.statusUpdate)
//Flashcard
const flashcardController = require("../apis/flashcard/flashcardController")
routes.post("/flashcard/add",flashcardController.add)
routes.post("/flashcard/all",flashcardController.getall)
routes.post("/flashcard/single",flashcardController.getsingle)
routes.post("/flashcard/pagination",flashcardController.getpagination)
routes.post("/flashcard/delete",flashcardController.deleteone)
routes.post("/flashcard/update",flashcardController.update)
routes.post("/flashcard/statusupdate",flashcardController.statusUpdate)

//FlashcardItem
const flashcarditemController = require("../apis/flashcarditem/flashcarditemController")
routes.post("/flashitem/add",flashcarditemController.add)
routes.post("/flashitem/all",flashcarditemController.getall)
routes.post("/flashitem/single",flashcarditemController.getsingle)
routes.post("/flashitem/pagination",flashcarditemController.getpagination)
routes.post("/flashitem/delete",flashcarditemController.deleteone)
routes.post("/flashitem/update",flashcarditemController.update)
routes.post("/flashitem/statusupdate",flashcarditemController.statusUpdate)

//request
const requestController = require("../apis/request/requestController")
routes.post("/request/add",requestController.add)
routes.post("/request/all",requestController.getall)
routes.post("/request/pagination",requestController.getpagination)
routes.post("/request/statusupdate",requestController.statusupdate)
routes.post("/request/update",requestController.update)
routes.post("/request/single",requestController.getsingle)



const bookController = require("../apis/book/bookcontroller");
routes.post("/book/add", bookController.add);
routes.post("/book/all", bookController.getall);
routes.post("/book/single", bookController.getsingle);
routes.post("/book/pagination", bookController.getpagination);
routes.post("/book/delete", bookController.deleteone);
routes.post("/book/update", bookController.update);
routes.post("/book/statusupdate", bookController.statusUpdate);

module.exports = routes