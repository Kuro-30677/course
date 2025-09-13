import React from 'react';
import { useCourseStore } from '../store/CourseStore';

export default function DropButton({ courseId }) {
	const { dropCourse } = useCourseStore();

	const handleDrop = () => {
		dropCourse(courseId);
	};

	return (
		<button onClick={handleDrop} style={{ color: 'white', background: 'red', border: 'none', borderRadius: 4, padding: '4px 12px', cursor: 'pointer' }}>
			ถอน
		</button>
	);
}
