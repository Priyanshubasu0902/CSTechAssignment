import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddAgent from "./pages/AddAgent";
import UploadTask from "./pages/UploadTask";
import { useContext } from "react";
import { AppContext } from "./Context/AppContext";

const App = () => {
  const { adminToken, adminData } = useContext(AppContext);

  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        {adminToken && adminData ? (
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="add-agent" element={<AddAgent />} />
            <Route path="upload-task" element={<UploadTask />} />
          </Route>
        ) : null}
      </Routes>
    </div>
  );
};

export default App;
