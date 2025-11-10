import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import lessonsService from "../../service/lessons.service";
import { useEffect, useState } from "react";

function EditLesson() {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.id;
  const [lesson, setLesson] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchLesson = async () => {
      const res = await lessonsService.getLesson(id);
      const data = res.data;
      setLesson(data);
    };
    fetchLesson();
  }, [id]);

  const handleEdit = async (data) => {
    try {
      if (data.price <= 0)
        return setError("price", { gt0: "Gía phải lớn hơn 0" });
      const res = await lessonsService.editLesson(id, data);
      if (res?.status === 200) {
        navigate("/lessons");
      } else {
        reset();
      }
    } catch (err) {
      console.log(err);
      reset();
    }
  };

  return (
    <div>
      <h1>Edit Lessons</h1>
      <form onSubmit={handleSubmit(handleEdit)}>
        <div className="form-group">
          <label htmlFor="exampleInputTitle">Title</label>
          <input
            type="title"
            defaultValue={lesson?.title}
            className="form-control"
            id="exampleInputTitle"
            aria-describedby="emailHelp"
            placeholder="Enter title"
            {...register("title", {
              required: true,
            })}
          />
          {errors.title?.type === "required" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              Title is required
            </p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="exampleInputContent">content</label>
          <input
            type="content"
            defaultValue={lesson?.content}
            className="form-control"
            id="exampleInputContent"
            placeholder="content"
            {...register("content", {
              required: false,
            })}
          />
          {errors.content?.type === "required" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              content is required
            </p>
          )}
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default EditLesson;
