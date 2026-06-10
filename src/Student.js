import { useParams } from 'react-router-dom';

function Student() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [groupName, setGroupName] = useState('');

  useEffect(() => {
    const studentsData = JSON.parse(localStorage.getItem('students')) || students;
    const groupsData = JSON.parse(localStorage.getItem('groups')) || groups;

    const studentObj = studentsData.find(s => s.id === parseInt(id));
    setStudent(studentObj);

    if (studentObj) {
      const group = groupsData.find(g => g.id === studentObj.groupId);
      setGroupName(group ? group.name : '');
    }
  }, [id]);

  if (!student) return <p>Загрузка...</p>;

  const attendancePercent = student.attendance;
  const averageGrade = (student.grades.reduce((a, b) => a + b, 0) / student.grades.length).toFixed(2);

  // Стиль статуса проекта
  const getStatusColor = () => {
    switch (student.projectStatus) {
      case 'В работе': return 'yellow';
      case 'На проверке': return 'blue';
      case 'Сдано': return 'green';
      default: return 'gray';
    }
  };

  return (
    <div>
      <h2>{student.name}</h2>
      <p>Группа: {groupName}</p>
      <p>Процент посещаемости: {attendancePercent}%</p>
      <p>Средняя оценка: {averageGrade}</p>
      <h3>Текущий проект: {student.currentProject}</h3>
      <p>
        Статус проекта:
        <span style={{ backgroundColor: getStatusColor(), padding: '2px 8px', borderRadius: '4px', color: '#fff', marginLeft: '10px' }}>
          {student.projectStatus}
        </span>
      </p>
      <h3>Пройденные предметы:</h3>
      <ul>
        {student.subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </div>
  );
}