const express= require("express")

const router = express.Router()

const students = [

{ id: 1, name: "Alice" },

{ id: 2, name: "Bob" },

{ id: 3, name: "Charlie" }

];

router.get("/",(req,res)=>{
    try {
        res.status(200).json({
            Students : `${students[0].name},${students[1].name},${students[2].name}`
        })
    } catch (error) {
        res.status(500).json({
      message: error.message
    });
    }
})
router.get("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({message: `${student.name}`
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports=router