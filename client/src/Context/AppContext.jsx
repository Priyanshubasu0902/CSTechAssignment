import { useEffect } from "react";
import { createContext } from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {toast} from 'react-toastify'

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [adminToken, setAdminToken] = useState(null);
  const [adminData, setAdminData] = useState(null);

  const navigate = useNavigate();

  const fetchAdminData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/admin/getAdmin", {
        headers: { token: adminToken },
      });

      if (data.success) {
        setAdminData(data.admin);
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const Token = localStorage.getItem("token");
    if (Token) {
      setAdminToken(Token);
    }
    else{
      navigate('/')
    }
  }, []);

  useEffect(() => {
    if (adminToken) {
      fetchAdminData();
    }
  }, [adminToken]);

  const value = {
    backendUrl,
    adminToken,
    setAdminToken,
    adminData,
    setAdminData,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
