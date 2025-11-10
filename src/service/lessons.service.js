import axios from "axios";
import { BASE_URL } from "../constant/url";

export const createLesson = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/lessons`, data, {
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

export const getLessons = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/lessons`, {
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

export const getLesson = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/lessons/${id}`, {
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

export const editLesson = async (id, data) => {
  try {
    const res = await axios.patch(`${BASE_URL}/lessons/${id}`, data, {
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

export const delLessons = async (id) => {
  try {
    const res = await axios.delete(`${BASE_URL}/lessons/${id}`, {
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

export default { getLessons, delLessons, createLesson, editLesson, getLesson };
