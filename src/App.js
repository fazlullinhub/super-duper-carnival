// import React, { useState } from "react";
// import StudentRow from "./StudentRow";
// import StudentCard from "./StudentCard";

// const initialStudents = [
//   { id: 1, name: "Алина Иванова", group: "ГД-1", present: false, grade: null },
//   { id: 2, name: "Максим Петров", group: "ГД-1", present: false, grade: null },
//   { id: 3, name: "Ольга Смирнова", group: "ГД-1", present: false, grade: null },
//   { id: 4, name: "Игорь Кузнецов", group: "ГД-1", present: false, grade: null },
//   { id: 5, name: "Екатерина Морозова", group: "ГД-1", present: false, grade: null },
//   { id: 6, name: "Дмитрий Савин", group: "ГД-1", present: false, grade: null },
//   { id: 7, name: "Мария Федорова", group: "ГД-1", present: false, grade: null },
//   { id: 8, name: "Алексей Новиков", group: "ГД-1", present: false, grade: null },
// ];

// function App() {
//   const [students, setStudents] = useState(initialStudents);
//   const [lessonTopic, setLessonTopic] = useState("React map() и key");
//   const [selectedId, setSelectedId] = useState(null);

//   // Переключить присутствие студента
//   function togglePresence(id) {
//     setStudents(prev =>
//       prev.map(s =>
//         s.id === id
//           ? { ...s, present: !s.present, grade: !s.present ? s.grade : null } // если отмечаем как отсутствующего — очищаем оценку
//           : s
//       )
//     );
//   }

//   // Установить оценку (только если студент присутствует)
//   function setGrade(id, grade) {
//     setStudents(prev =>
//       prev.map(s => (s.id === id ? { ...s, grade: grade } : s))
//     );
//   }

//   // Выбрать студента для карточки
//   function selectStudent(id) {
//     setSelectedId(id);
//   }

//   const selectedStudent = students.find(s => s.id === selectedId) || null;
//   const presentCount = students.filter(s => s.present).length;

//   return (
//     <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
//       <h1>Электронный журнал группы</h1>
//       <h2>Тема занятия: {lessonTopic}</h2>

//       <div style={{ marginBottom: 10 }}>
//         Всего студентов: {students.length} • Присутствует: {presentCount}
//       </div>

//       <table border="1" cellPadding="6" cellSpacing="0">
//         <thead>
//           <tr>
//             <th>ФИО</th>
//             <th>Группа</th>
//             <th>Посещаемость</th>
//             <th>Оценка</th>
//             <th>Действие</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map(student => (
//             <StudentRow
//               key={student.id} // использование key
//               id={student.id}
//               name={student.name}
//               group={student.group}
//               present={student.present}
//               grade={student.grade}
//               onTogglePresence={() => togglePresence(student.id)}
//               onSetGrade={(g) => setGrade(student.id, g)}
//               onSelect={() => selectStudent(student.id)}
//             />
//           ))}
//         </tbody>
//       </table>

//       <div style={{ marginTop: 20 }}>
//         {selectedStudent ? (
//           <StudentCard
//             student={selectedStudent}
//             onTogglePresence={() => togglePresence(selectedStudent.id)}
//             onSetGrade={(g) => setGrade(selectedStudent.id, g)}
//             onClose={() => setSelectedId(null)}
//           />
//         ) : (
//           <div>Выберите студента, чтобы посмотреть карточку (нажмите «Открыть»).</div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from "react";
// import StudentRow from "./StudentRow";
// import StudentCard from "./StudentCard";

// const initialStudents = [
//   { id: 1, name: "Алина Иванова", group: "ГД-1", present: false, grade: null },
//   { id: 2, name: "Максим Петров", group: "ГД-1", present: false, grade: null },
//   { id: 3, name: "Ольга Смирнова", group: "ГД-1", present: false, grade: null },
//   { id: 4, name: "Игорь Кузнецов", group: "ГД-1", present: false, grade: null },
//   { id: 5, name: "Екатерина Морозова", group: "ГД-1", present: false, grade: null },
//   { id: 6, name: "Дмитрий Савин", group: "ГД-1", present: false, grade: null },
//   { id: 7, name: "Мария Федорова", group: "ГД-1", present: false, grade: null },
//   { id: 8, name: "Алексей Новиков", group: "ГД-1", present: false, grade: null },
// ];

// function App() {
//   const [students, setStudents] = useState(() => {
//     const saved = localStorage.getItem("students");
//     return saved ? JSON.parse(saved) : initialStudents;
//   });

//   const [lessonTopic, setLessonTopic] = useState(() => {
//     return localStorage.getItem("lessonTopic") || "React map() и key";
//   });

//   const [newLessonTopic, setNewLessonTopic] = useState("");
//   const [selectedId, setSelectedId] = useState(null);

//   useEffect(() => {
//     localStorage.setItem("students", JSON.stringify(students));
//   }, [students]);

//   useEffect(() => {
//     localStorage.setItem("lessonTopic", lessonTopic);
//   }, [lessonTopic]);

//   function togglePresence(id) {
//     setStudents(prev =>
//       prev.map(s =>
//         s.id === id
//           ? { ...s, present: !s.present, grade: !s.present ? s.grade : null }
//           : s
//       )
//     );
//   }

//   function setGrade(id, grade) {
//     setStudents(prev =>
//       prev.map(s => (s.id === id ? { ...s, grade } : s))
//     );
//   }

//   function selectStudent(id) {
//     setSelectedId(id);
//   }

//   function addLessonTopic() {
//     if (newLessonTopic.trim() !== "") {
//       setLessonTopic(newLessonTopic.trim());
//       setNewLessonTopic("");
//     }
//   }

//   function deleteLessonTopic() {
//     setLessonTopic("");
//   }

//   const selectedStudent = students.find(s => s.id === selectedId) || null;
//   const presentCount = students.filter(s => s.present).length;

//   return (
//     <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
//       <h1>Электронный журнал группы</h1>

//       {/* Поле для темы урока */}
//       <div style={{ marginBottom: 10 }}>
//         <h2>Тема урока:</h2>
//         {lessonTopic ? (
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <span style={{ fontWeight: "bold" }}>{lessonTopic}</span>
//             <button onClick={deleteLessonTopic}>Удалить тему</button>
//           </div>
//         ) : (
//           <div>
//             <input
//               type="text"
//               placeholder="Введите новую тему"
//               value={newLessonTopic}
//               onChange={(e) => setNewLessonTopic(e.target.value)}
//             />
//             <button onClick={addLessonTopic}>Добавить тему</button>
//           </div>
//         )}
//       </div>

//       <div style={{ marginBottom: 10 }}>
//         Всего студентов: {students.length} • Присутствует: {presentCount}
//       </div>

//       <table border="1" cellPadding="6" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>ФИО</th>
//             <th>Группа</th>
//             <th>Посещаемость</th>
//             <th>Оценка</th>
//             <th>Действие</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map(student => (
//             <StudentRow
//               key={student.id}
//               id={student.id}
//               name={student.name}
//               group={student.group}
//               present={student.present}
//               grade={student.grade}
//               onTogglePresence={() => togglePresence(student.id)}
//               onSetGrade={(g) => setGrade(student.id, g)}
//               onSelect={() => selectStudent(student.id)}
//             />
//           ))}
//         </tbody>
//       </table>

//       <div style={{ marginTop: 20 }}>
//         {selectedStudent ? (
//           <StudentCard
//             student={selectedStudent}
//             onTogglePresence={() => togglePresence(selectedStudent.id)}
//             onSetGrade={(g) => setGrade(selectedStudent.id, g)}
//             onClose={() => setSelectedId(null)}
//           />
//         ) : (
//           <div>Выберите студента, чтобы посмотреть карточку (нажмите «Открыть»).</div>
//         )}
//       </div>
//     </div>
//   );
// }

import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Журнал</Link> |{' '}
        <Link to="/schedule">Расписание</Link> |{' '}
        <Link to="/group">Группа</Link>
      </nav>
      <Switch>
        <Route exact path="/" component={Journal} />
        <Route path="/schedule" component={Schedule} />
        <Route exact path="/group" component={Group} />
        <Route path="/student/:id" component={Student} />
        <Route path="/data" component={Data} />
      </Switch>
    </Router>
  );
}

export default App;