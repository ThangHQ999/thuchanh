import { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import coursesService, { getCourses } from "../../service/courses.service";
import { useNavigate } from "react-router-dom";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const res = await getCourses();
      const dataCourses = res.data;
      setCourses(dataCourses);
    };
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Bạn có xác nhận xóa khóa học này")) {
      await coursesService.delCourses(id);
      setCourses((old) => old.filter((o) => o.id !== id));
    }
  };

  return (
    <div>
      <Button variant="primary" onClick={() => navigate("/create-courses")}>
        Add Course
      </Button>
      <Table striped="columns">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Description</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.title}</td>
              <td>{c.description}</td>
              <td>{c.price}</td>
              <td>
                <button onClick={() => navigate(`/edit-courses/${c.id}`)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Courses;
