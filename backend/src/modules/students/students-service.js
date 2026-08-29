const {
findAllStudents,
addOrUpdateStudent,
findStudentDetail,
findStudentToSetStatus,
findStudentToUpdate,
deleteStudentById
} = require("./students-repository");

const getAllStudents = async (payload = {}) => {
const students = await findAllStudents(payload);
return students;
};

const addNewStudent = async (payload) => {
const student = await addOrUpdateStudent(payload);
return student;
};

const getStudentDetail = async (id) => {
const student = await findStudentDetail(id);

if (!student) {
    throw new Error("Student not found");
}

return student;

};

const setStudentStatus = async (payload) => {
const result = await findStudentToSetStatus(payload);

if (!result) {
    throw new Error("Student not found");
}

return {
    message: "Student status updated successfully"
};

};

const updateStudent = async (payload) => {
const result = await findStudentToUpdate(payload);

if (!result) {
    throw new Error("Student not found");
}

return result;

};

const deleteStudent = async (id) => {
const result = await deleteStudentById(id);

if (!result) {
    throw new Error("Student not found");
}

return {
    message: "Student deleted successfully",
    id: result.id
};

};

module.exports = {
getAllStudents,
addNewStudent,
getStudentDetail,
setStudentStatus,
updateStudent,
deleteStudent
};
