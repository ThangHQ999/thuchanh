import { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import lessonsService, { getLessons } from "../../service/lessons.service";
import { useNavigate } from "react-router-dom";

function Lessons() {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const fetchLessons = async () => {
      const res = await getLessons();
      const dataLessons = res.data;
      setLessons(dataLessons);
    };
    fetchLessons();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Bạn có xác nhận xóa lesson này")) {
      await lessonsService.delLessons(id);
      setLessons((old) => old.filter((o) => o.id !== id));
    }
  };

  return (
    <div>
      <Button variant="primary" onClick={() => navigate("/create-lessons")}>
        Add Lesson
      </Button>
      <Table striped="columns">
        <thead>
          <tr>
            <th>Id</th>
            <th>LessonId</th>
            <th>Title</th>
            <th>Content</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.lessonId}</td>
              <td>{l.title}</td>
              <td>{l.content}</td>
              <td>
                <button onClick={() => navigate(`/edit-lessons/${l.id}`)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(l.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Lessons;
