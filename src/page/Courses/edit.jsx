import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import coursesService from "../../service/courses.service";
import { useEffect, useState } from "react";

function EditCourses() {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.id;
  const [course, setCourse] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await coursesService.getCourse(id);
      const data = res.data;
      setCourse(data);
    };
    fetchCourse();
  }, [id]);

  const handleEdit = async (data) => {
    try {
      if (data.price <= 0)
        return setError("price", { gt0: "Gía phải lớn hơn 0" });
      const res = await coursesService.editCourse(id, data);
      if (res?.status === 200) {
        navigate("/courses");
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
      <h1>Edit Courses</h1>
      <form onSubmit={handleSubmit(handleEdit)}>
        <div className="form-group">
          <label htmlFor="exampleInputTitle">Title</label>
          <input
            type="text"
            defaultValue={course?.title}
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
          <label htmlFor="exampleInputPrice">Price</label>
          <input
            type="number"
            defaultValue={course?.price}
            className="form-control"
            id="exampleInputPrice"
            placeholder="price"
            {...register("price", { required: true, numeric: true })}
          />
          {errors.price?.type === "gt0" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              {errors.price.message}
            </p>
          )}
          {errors.price?.type === "required" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              {errors.price.message}
            </p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="exampleInputDescription">Description</label>
          <input
            type="description"
            defaultValue={course?.description}
            className="form-control"
            id="exampleInputDescription"
            placeholder="description"
            {...register("description", {
              required: false,
            })}
          />
          {errors.description?.type === "required" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              description is required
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

export default EditCourses;
