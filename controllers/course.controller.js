const { validationResult } = require("express-validator");
const Course = require("../model/courseModel");
const { SUCCESS, FAIL, ERROR } = require("../utils/httpStatusText");
const asyncWraber = require("../middleware/asyncWraber");
const appError = require("../utils/appError");

const getAllCourses = asyncWraber( async (req, res) => {
  const query = req.query;

  const limit = query.limit || 10;
  const page = query.page || 1;

  const skip = (page - 1) * limit;

  const allCourses = await Course.find(
    {},
    { __v: 0 },
    { skip: skip, limit: limit }
  );

  res.json({ status: SUCCESS, data: { courses: allCourses } });

  res.end();
});

const getSingleCourse = asyncWraber(async (req, res , next) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId, { __v: 0 });

  if (!course) {
    const error = appError.create(404 , "Course Is Not Found" , FAIL);
    return next(error);
    
  }
  res.json({ status: SUCCESS, data: { course } });

  res.end();
});

const createCourse = asyncWraber(async (req, res , next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = appError.create(400 , errors.array() , FAIL);
    return next(error);
  }

  const newCourse = new Course(req.body);

  await newCourse.save();

  res.status(201).json({ status: SUCCESS, data: { course: newCourse } });

  res.end();
});

const updateCourse = asyncWraber(async (req, res , next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = appError.create(400 , errors.array() , FAIL);
    return next(error);
  }

  const { courseId } = req.params;

  const updatedCourse = await Course.findByIdAndUpdate(
    courseId,
    { ...req.body },
    { new: true }
  );

  if (!updatedCourse) {
    const error = appError.create(400 , "course Not Found" , FAIL);
    return next(error);
  }

  res.status(200).json({ status: SUCCESS, data: { course: updatedCourse } });

  res.end();
});

const deleteCourse = asyncWraber(async (req, res , next) => {
  const { courseId } = req.params;

  const deletedCourse = await Course.findOneAndDelete({ _id: courseId });
  if (!deletedCourse) {
    const error = appError.create(404 ,  "Course not found" , Error);
    return next(error);
  }

  res.json({ status: SUCCESS, data: null });

  res.end();
});

module.exports = {
  getAllCourses,
  getSingleCourse,
  createCourse,
  updateCourse,
  deleteCourse,
};
