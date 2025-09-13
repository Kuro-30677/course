import React, { createContext, useContext, useState } from 'react';

// โครงสร้างข้อมูลรายวิชา
// { id, nameTH, nameEN, credit, instructor, grade }

const CourseStoreContext = createContext();

export function useCourseStore() {
	return useContext(CourseStoreContext);
}

export function CourseStoreProvider({ children }) {
	const [courses, setCourses] = useState([]);
	const [droppedCourses, setDroppedCourses] = useState([]);

	// เพิ่มรายวิชา
	const addCourse = (course) => {
		setCourses((prev) => [...prev, course]);
	};

	// ถอนรายวิชา
	const dropCourse = (id) => {
		setCourses((prev) => {
			const course = prev.find((c) => c.id === id);
			if (!course) return prev;
			setDroppedCourses((d) => [...d, course]);
			return prev.filter((c) => c.id !== id);
		});
	};

	// คำนวณ GPA (เฉพาะรายวิชาที่ยังไม่ถอน)
	const calculateGPA = () => {
		if (courses.length === 0) return 0;
		let totalCredits = 0;
		let totalPoints = 0;
		courses.forEach((c) => {
			const gradePoint = gradeToPoint(c.grade);
			totalCredits += Number(c.credit);
			totalPoints += gradePoint * Number(c.credit);
		});
		return totalCredits === 0 ? 0 : (totalPoints / totalCredits).toFixed(2);
	};

	// แปลงเกรดเป็นคะแนน (ปรับตามระบบเกรดที่ใช้)
	function gradeToPoint(grade) {
		switch (grade) {
			case 'A': return 4.0;
			case 'B+': return 3.5;
			case 'B': return 3.0;
			case 'C+': return 2.5;
			case 'C': return 2.0;
			case 'D+': return 1.5;
			case 'D': return 1.0;
			case 'F': return 0.0;
			default: return 0.0;
		}
	}

	return (
		<CourseStoreContext.Provider value={{
			courses,
			droppedCourses,
			addCourse,
			dropCourse,
			calculateGPA
		}}>
			{children}
		</CourseStoreContext.Provider>
	);
}
