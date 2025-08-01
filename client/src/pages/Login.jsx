import { useContext, useState } from "react";
import { AppContext } from "../Context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {backendUrl, setAdminToken} = useContext(AppContext)

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // console.log(email);
    // console.log(password);
    try {
      const { data } = await axios.post(backendUrl + "/api/admin/login", {
        email,
        password,
      });
      if (data.success) {
        setAdminToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success("Logged In");
        navigate("/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full bg-[#692be0] min-h-screen flex items-center justify-center">
      <div className="w-90 bg-white border border-[#692be0] shadow-2xl border-3 rounded-3xl p-5">
        <h2 className="text-center text-[#692be0] text-3xl mt-4 font-bold">
          Welcome
        </h2>
        <p className="text-center text-gray-500">Login to our platform</p>
        <form
          onSubmit={(e) => onSubmitHandler(e)}
          className="flex flex-col gap-1"
          action=""
        >
          <label htmlFor="">
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="border rounded-md focus:outline-[#692be0] focus:outline-3 w-full px-2 h-14 mt-1 text-lg font-semibold"
              type="email"
              placeholder="Email"
              required
            />
          </label>
          <label htmlFor="">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="border rounded-md focus:outline-[#692be0] focus:outline-3 w-full px-2 h-14 mt-1 text-lg font-semibold"
              type="password"
              required
              placeholder="Password"
            />
          </label>
          <input
            type="submit"
            value="Login"
            className="bg-[#814de5] text-white text-lg h-14 rounded-lg mt-2 font-semibold cursor-pointer hover:bg-[#692be0]"
          />
        </form>
      </div>
    </div>
  );
};

export default Login;
