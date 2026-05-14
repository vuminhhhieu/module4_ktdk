const Teacher = require('../models/teacher.model');
const User = require('../models/user.model');

// Generate unique 10-digit code
async function generateUniqueCode() {
  let code;
  let exists = true;
  while (exists) {
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    exists = await Teacher.findOne({ code });
  }
  return code;
}

// GET /teachers
exports.getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Teacher.countDocuments({ isDeleted: false });

    const teachers = await Teacher.find({ isDeleted: false })
      .populate('userId', 'name email phoneNumber address identity dob')
      .populate('teacherPositions', 'name code des isActive')
      .skip(skip)
      .limit(limit)
      .lean();

    const data = teachers.map((t) => ({
      _id: t._id,
      code: t.code,
      name: t.userId?.name,
      email: t.userId?.email,
      phoneNumber: t.userId?.phoneNumber,
      address: t.userId?.address,
      identity: t.userId?.identity,
      dob: t.userId?.dob,
      isActive: t.isActive,
      startDate: t.startDate,
      endDate: t.endDate,
      teacherPositions: t.teacherPositions,
      degrees: t.degrees,
    }));

    res.json({
      success: true,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /teachers
exports.createTeacher = async (req, res) => {
  try {
    const {
      name, email, phoneNumber, address, identity, dob,
      startDate, endDate, teacherPositions, degrees, isActive,
    } = req.body;

    // Check email unique
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email đã tồn tại!' });
    }

    // Create user
    const user = await User.create({
      name, email, phoneNumber, address, identity, dob, role: 'TEACHER',
    });

    // Generate unique code
    const code = await generateUniqueCode();

    // Create teacher
    const teacher = await Teacher.create({
      userId: user._id,
      code,
      startDate,
      endDate,
      teacherPositions: teacherPositions || [],
      degrees: degrees || [],
      isActive: isActive !== undefined ? isActive : true,
    });

    const populated = await teacher.populate([
      { path: 'userId', select: 'name email phoneNumber address identity dob' },
      { path: 'teacherPositions', select: 'name code' },
    ]);

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
