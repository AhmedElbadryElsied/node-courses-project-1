const express = require("express");

const {
  getAllCourses,
  getSingleCourse,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/course.controller");
const {
  createCoursesValidationSchema,
  updateCourseValidationSchema,
} = require("../middleware/coursesValidationSchema");
const verifyToken = require("../middleware/veryFyToken");
const allaudTo = require("../middleware/allaudTo");
const userRoles = require("../utils/userRoles");

const router = express.Router();



router
  .route("/")
  .get(getAllCourses)
  .post(createCoursesValidationSchema(),verifyToken , allaudTo(userRoles.ADMIN , userRoles.MANIGER), createCourse);

router
  .route("/:courseId")
  .get(getSingleCourse)
  .put(updateCourseValidationSchema(), verifyToken , allaudTo(userRoles.ADMIN , userRoles.MANIGER) , updateCourse)
  .delete(verifyToken , allaudTo(userRoles.MANIGER) , deleteCourse)

module.exports = router;
