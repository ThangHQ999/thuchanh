import axios from "axios";
import { BASE_URL } from "../constant/url";

export const login = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, data, {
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

export const register = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/register`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};

export default { login, register };
