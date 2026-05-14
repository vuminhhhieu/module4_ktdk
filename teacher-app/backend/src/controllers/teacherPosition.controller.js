const TeacherPosition = require('../models/teacherPosition.model');

// GET /teacher-positions
exports.getTeacherPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false }).lean();
    res.json({ success: true, data: positions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /teacher-positions
exports.createTeacherPosition = async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Code là bắt buộc!' });
    }

    const existing = await TeacherPosition.findOne({ code });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Code đã tồn tại!' });
    }

    const position = await TeacherPosition.create({
      name, code, des,
      isActive: isActive !== undefined ? isActive : true,
    });

    res.status(201).json({ success: true, data: position });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
