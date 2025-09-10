const { body } = require("express-validator");

const createCoursesValidationSchema = () => {
  return[
    body("title")
      .notEmpty()
      .withMessage("The Title Is Required")
      .isLength({ min: 2, max: 20 })
      .withMessage("Number Is Digets Is Small Or big"),
    body("price").notEmpty().withMessage("The Price Is Required"),
  ];
  
};
const updateCourseValidationSchema = () => {
return[
    body("title")
      .notEmpty()
      .withMessage("The Title Is Required")
      .isLength({ min: 2, max: 20 })
      .withMessage("Number Is Digets Is Small Or big"),
    body("price").notEmpty().withMessage("The Price Is Required"),
  ];

  
};

module.exports = {
  createCoursesValidationSchema,
  updateCourseValidationSchema,
};
