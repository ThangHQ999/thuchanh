import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./page/Auth/Login";
import Register from "./page/Auth/Register";
import Home from "./page/Home";
import Courses from "./page/Courses/main";
import CreateCourses from "./page/Courses/create";
import NotFound from "./page/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import Lessons from "./page/Lessons/main";
import EditCourses from "./page/Courses/edit";
import CreateLessons from "./page/Lessons/create";
import EditLesson from "./page/Lessons/edit";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Home />} path="/"></Route>
        <Route element={<Login />} path="/login"></Route>
        <Route element={<Register />} path="/register"></Route>
        {/* Courses */}
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <Courses />
            </ProtectedRoute>
          }
          path="/courses"
        ></Route>
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <CreateCourses />
            </ProtectedRoute>
          }
          path="/create-courses"
        ></Route>
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <EditCourses />
            </ProtectedRoute>
          }
          path="/edit-courses/:id"
        ></Route>
        {/* Lesson */}
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <Lessons />
            </ProtectedRoute>
          }
          path="/lessons"
        ></Route>
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <CreateLessons />
            </ProtectedRoute>
          }
          path="/create-lessons"
        ></Route>
        <Route
          element={
            <ProtectedRoute requireAdmin>
              <EditLesson />
            </ProtectedRoute>
          }
          path="/edit-lessons/:id"
        ></Route>
        <Route element={<NotFound />} path="*"></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
