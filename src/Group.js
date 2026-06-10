import { useState, useEffect } from 'react';

function Group() {
  const [group, setGroup] = useState(null);
  const [studentsInGroup, setStudentsInGroup] = useState([]);

  useEffect(() => {
    const groupsData = JSON.parse(localStorage.getItem('groups')) || groups;
    const studentsData = JSON.parse(localStorage.getItem('students')) || students;

    const currentGroup = groupsData[0]; // например, выбираем первую группу
    setGroup(currentGroup);

    const filteredStudents = studentsData.filter(s => s.groupId === currentGroup.id);
    setStudentsInGroup(filteredStudents);
  }, []);

  const scheduleTopic = schedule.currentTopic;

  return (
    <div>
      {group && (
        <>
          <h2>Группа: {group.name}</h2>
          <p>Количество студентов: {studentsInGroup.length}</p>
          <h3>Список студентов:</h3>
          <ul>
            {studentsInGroup.map(student => (
              <li key={student.id}>
                <Link to={`/student/${student.id}`}>{student.name}</Link>
              </li>
            ))}
          </ul>
          <p>Текущая тема занятия: {scheduleTopic}</p>
        </>
      )}
    </div>
  );
}