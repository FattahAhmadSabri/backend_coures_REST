const express = require("express");

const router = express.Router();

const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },

  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];

router.get("/", (req, res) => {
  try {
    res.status(200).json({
      Courses: `${courses[0].name},${courses[1].name}}`,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    const course = courses.find(course => course.id === id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json({message: `${course.name}`
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


module.exports=router