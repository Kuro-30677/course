
import React, { useState } from 'react';
import './App.css';
import { CourseStoreProvider, useCourseStore } from './store/CourseStore';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import CourseDrop from './components/CourseDrop';



function GPAView() {
  const { calculateGPA } = useCourseStore();
  const [gpa, setGpa] = useState(null);

  const handleClick = () => {
    setGpa(calculateGPA());
  };

  return (
    <div style={{ margin: '24px 0', fontWeight: 'bold', fontSize: 18 }}>
      <button onClick={handleClick} style={{ padding: '6px 18px', fontSize: 16, borderRadius: 6, background: '#1976d2', color: 'white', border: 'none', cursor: 'pointer' }}>
        คำนวณ GPA
      </button>
      {gpa !== null && (
        <span style={{ marginLeft: 16 }}>GPA รวม: {gpa}</span>
      )}
    </div>
  );
}

function App() {
  return (
    <CourseStoreProvider>
      <div className="App" style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
        <h2>ระบบการถอนรายวิชา</h2>
        <CourseForm />
        <CourseList />
        <GPAView />
        <CourseDrop />
      </div>
    </CourseStoreProvider>
  );
}

export default App;
