import React from 'react';
import { useCourseStore } from '../store/CourseStore';

export default function CourseDrop() {
	const { droppedCourses } = useCourseStore();

	if (droppedCourses.length === 0) return <div>ยังไม่มีรายวิชาที่ถอน</div>;

	return (
		<div style={{ marginTop: 32 }}>
			<h3>รายวิชาที่ถอน</h3>
			<table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
				<thead>
					<tr>
						<th>รหัสวิชา</th>
						<th>ชื่อวิชา (ไทย)</th>
						<th>ชื่อวิชา (อังกฤษ)</th>
						<th>หน่วยกิต</th>
						<th>อาจารย์ผู้สอน</th>
						<th>เกรด</th>
					</tr>
				</thead>
				<tbody>
					{droppedCourses.map((c) => (
						<tr key={c.id}>
							<td>{c.id}</td>
							<td>{c.nameTH}</td>
							<td>{c.nameEN}</td>
							<td>{c.credit}</td>
							<td>{c.instructor}</td>
							<td>{c.grade}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
