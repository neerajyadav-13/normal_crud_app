const mongoose = require("mongoose");
const Student = require("../models/Student");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const sendError = (res, statusCode, message, details = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    details
  });
};

const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return sendError(res, 409, `${field} already exists`);
    }

    if (error.name === "ValidationError") {
      return sendError(res, 400, "Validation failed", error.message);
    }

    return sendError(res, 500, "Failed to create student", error.message);
  }
};

const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    return sendError(res, 500, "Failed to fetch students", error.message);
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return sendError(res, 400, "Invalid student id");
    }

    const student = await Student.findById(id);

    if (!student) {
      return sendError(res, 404, "Student not found");
    }

    return res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    return sendError(res, 500, "Failed to fetch student", error.message);
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return sendError(res, 400, "Invalid student id");
    }

    const student = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!student) {
      return sendError(res, 404, "Student not found");
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return sendError(res, 409, `${field} already exists`);
    }

    if (error.name === "ValidationError") {
      return sendError(res, 400, "Validation failed", error.message);
    }

    return sendError(res, 500, "Failed to update student", error.message);
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return sendError(res, 400, "Invalid student id");
    }

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return sendError(res, 404, "Student not found");
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully"
    });
  } catch (error) {
    return sendError(res, 500, "Failed to delete student", error.message);
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
