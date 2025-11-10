import axios from "axios";
import { BASE_URL } from "../constant/url";

export const createCourse = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/courses`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
    return;
  }
};

export const getCourses = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/courses`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
    return;
  }
};

export const getCourse = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/courses/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
    return;
  }
};

export const editCourse = async (id, data) => {
  try {
    const res = await axios.patch(`${BASE_URL}/courses/${id}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
    return;
  }
};

export const delCourses = async (id) => {
  try {
    const res = await axios.delete(`${BASE_URL}/courses/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
    return;
  }
};

export default { getCourses, delCourses, createCourse, editCourse, getCourse };
