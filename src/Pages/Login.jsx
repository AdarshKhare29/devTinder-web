import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/reducers/userSlice";
import { BASE_URL } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [emailId, setEmailId] = useState("dummy_6@gmail.com");
  const [password, setPassword] = useState("123Sdada@1");
  const [error, setError] = useState("");
  const user = useSelector((store) => store.user);
  const disptach = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      let res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      disptach(addUser(res.data?.data));
      navigate("/");
    } catch (error) {
      setError(error?.response?.data || "Something went wrong!");
      console.log(error);
    }
  };
  return (
    <div className="flex justify-center align-center my-10 ">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          placeholder="Email"
          value={emailId}
          onChange={(e) => setEmailId(e.target.value)}
        />

        <label className="label">Password</label>
        <input
          type="password"
          className="input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className="text-red-500">{error}</p>
        <button className="btn btn-neutral mt-4" onClick={handleLogin}>
          Login
        </button>
      </fieldset>
    </div>
  );
};
export default Login;
