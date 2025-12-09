import { RequestHandler } from "express";
import axios from "axios";

const DJANGO_API = "http://localhost:8000/api";

export const handleLogin: RequestHandler = async (req, res) => {
  try {
    const { username, password } = req.body;
    const response = await axios.post(`${DJANGO_API}/auth/login/`, {
      username,
      password,
    });
    res.json(response.data);
  } catch (error: any) {
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { error: "Login failed" });
  }
};

export const handleRegister: RequestHandler = async (req, res) => {
  try {
    const response = await axios.post(
      `${DJANGO_API}/auth/register/register/`,
      req.body,
    );
    res.json(response.data);
  } catch (error: any) {
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { error: "Register failed" });
  }
};

export const handleRefreshToken: RequestHandler = async (req, res) => {
  try {
    const { refresh } = req.body;
    const response = await axios.post(`${DJANGO_API}/auth/refresh/`, {
      refresh,
    });
    res.json(response.data);
  } catch (error: any) {
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { error: "Token refresh failed" });
  }
};
