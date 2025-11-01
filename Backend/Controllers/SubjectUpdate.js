const Semester = require('../Subject'); 

exports.SubjectUpdate = async (req, res) => {
  const { Course, Semester: semesterNumber, SubjectName } = req.body;

  try {
    const existing = await Semester.findOne({ Course, Semester: semesterNumber });

    if (!existing) {
      // Create new if not exists
      const newRecord = await Semester.create({
        Course,
        Semester: semesterNumber,
        SubjectName,
      });
      return res.status(201).json({
        message: 'Subjects created successfully',
        data: newRecord,
      });
    }

    // Update if exists
    const updated = await Semester.updateOne(
      { Course, Semester: semesterNumber },
      { $set: { SubjectName } }
    );

    res.status(200).json({
      message: 'Subjects updated successfully',
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating subjects',
      error: error.message,
    });
  }
};
