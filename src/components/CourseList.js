import React from 'react';
import { useCourseStore } from '../store/CourseStore';
import DropButton from './DropButton';

export default function CourseList() {
	const { courses } = useCourseStore();

	if (courses.length === 0) return <div>ไม่มีรายวิชาที่ลงทะเบียน</div>;

	return (
		<div style={{ marginBottom: 24 }}>
			<h3>รายวิชาที่ลงทะเบียน</h3>
			<table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
				<thead>
					<tr>
						<th>รหัสวิชา</th>
						<th>ชื่อวิชา (ไทย)</th>
						<th>ชื่อวิชา (อังกฤษ)</th>
						<th>หน่วยกิต</th>
						<th>อาจารย์ผู้สอน</th>
						<th>เกรด</th>
						<th>ถอน</th>
					</tr>
				</thead>
				<tbody>
					{courses.map((c) => (
						<tr key={c.id}>
							<td>{c.id}</td>
							<td>{c.nameTH}</td>
							<td>{c.nameEN}</td>
							<td>{c.credit}</td>
							<td>{c.instructor}</td>
							<td>{c.grade}</td>
							<td><DropButton courseId={c.id} /></td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
