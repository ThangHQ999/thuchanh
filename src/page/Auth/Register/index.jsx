import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import authService from "../../../service/auth.service";

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleRegister = async (data) => {
    try {
      await authService.register(data);
      navigate("/login");
    } catch (err) {
      console.log(err);
      reset();
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(handleRegister)}>
        <div className="form-group">
          <label htmlFor="exampleInputFullName">Your full name</label>
          <input
            type="fullname"
            className="form-control"
            id="exampleInputFullName"
            aria-describedby="emailHelp"
            placeholder="Enter full name"
            {...register("fullname", {
              required: true,
            })}
          />
          {errors.fullname?.type === "required" && (
            <p role="alert">Full name is required</p>
          )}
          <label htmlFor="exampleInputEmail1">Email address</label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="Enter email"
            {...register("email", {
              required: true,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "invalid email address",
              },
            })}
          />
          {errors.email?.type === "required" && (
            <p role="alert" style={{ backgroundColor: "red" }}>
              Email is required
            </p>
          )}
          <small id="emailHelp" className="form-text text-muted">
            We&apos;ll never share your email with anyone else.
          </small>
        </div>
        <select {...register("role")}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <div className="form-group">
          <label htmlFor="exampleInputPassword1">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            placeholder="Password"
            {...register("password", { required: true, minLength: 6 })}
          />
        </div>
        {errors.password?.type === "required" && (
          <p role="alert" style={{ backgroundColor: "red" }}>
            Password is required
          </p>
        )}
        {errors.password?.type === "minLength" && (
          <p role="alert" style={{ backgroundColor: "red" }}>
            Mật khẩu phải có 6 ký tự trở nên
          </p>
        )}
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Register;
