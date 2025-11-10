import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import lessonsService from "../../service/lessons.service";

function CreateLessons() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm();

  const handleCreate = async (data) => {
    try {
      if (data.price <= 0)
        return setError("price", { gt0: "Gía phải lớn hơn 0" });
      const res = await lessonsService.createLesson(data);
      if (res?.status === 201) {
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
      <h1>Create Lessons</h1>
      <form onSubmit={handleSubmit(handleCreate)}>
        <div className="form-group">
          <label htmlFor="exampleInputTitle">Title</label>
          <input
            type="title"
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

export default CreateLessons;
