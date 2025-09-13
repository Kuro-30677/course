import React, { useState } from 'react';
import { useCourseStore } from '../store/CourseStore';

const initialState = {
	id: '',
	nameTH: '',
	nameEN: '',
	credit: '',
	instructor: '',
	grade: '',
};

export default function CourseForm() {
	const [form, setForm] = useState(initialState);
	const { addCourse } = useCourseStore();

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!form.id || !form.nameTH || !form.credit || !form.grade) return;
		addCourse({ ...form });
		setForm(initialState);
	};

	return (
		<form onSubmit={handleSubmit} style={{ marginBottom: 24, border: '1px solid #ccc', padding: 16, borderRadius: 8 }}>
			<h3>เพิ่มรายวิชา</h3>
			<div>
				<label>รหัสวิชา: <input name="id" value={form.id} onChange={handleChange} required /></label>
			</div>
			<div>
				<label>ชื่อวิชา (ไทย): <input name="nameTH" value={form.nameTH} onChange={handleChange} required /></label>
			</div>
			<div>
				<label>ชื่อวิชา (อังกฤษ): <input name="nameEN" value={form.nameEN} onChange={handleChange} /></label>
			</div>
			<div>
				<label>หน่วยกิต: <input name="credit" type="number" min="0" value={form.credit} onChange={handleChange} required /></label>
			</div>
			<div>
				<label>อาจารย์ผู้สอน: <input name="instructor" value={form.instructor} onChange={handleChange} /></label>
			</div>
			<div>
				<label>เกรด: 
					<select name="grade" value={form.grade} onChange={handleChange} required>
						<option value="">เลือกเกรด</option>
						<option value="A">A</option>
						<option value="B+">B+</option>
						<option value="B">B</option>
						<option value="C+">C+</option>
						<option value="C">C</option>
						<option value="D+">D+</option>
						<option value="D">D</option>
						<option value="F">F</option>
					</select>
				</label>
			</div>
			<button type="submit">เพิ่มรายวิชา</button>
		</form>
	);
}
