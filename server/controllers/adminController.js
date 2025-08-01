import bcrypt from "bcrypt";
import adminModel from "../models/Admin.js";
import generateToken from "../utils/generateToken.js";

export const registerAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  if (name==='' || email==='' || password==='') {
    return res.json({ success: false, message: "Missing Details" });
  }

  try {
    const adminExists = await adminModel.findOne({ email });
    if (adminExists) {
      return res.json({
        success: false,
        message: "Admin already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const admin = await adminModel.create({
      name,
      password: hashPassword,
      email,
    });

    res.json({
      success: true,
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
      },
      token: generateToken(admin._id),
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
   if ( email==='' || password==='') {
    return res.json({ success: false, message: "Missing Details" });
  }
  try {
    const admin = await adminModel.findOne({ email });
      if (!admin) {
        return res.json({ success: false, message: "Invalid credentials" });
      }
      if (await bcrypt.compare(password, admin.password)) {
        res.json({
          success: true,
          admin: {
            _id: admin._id,
            name: admin.name,
            email: admin.email,
          },
          token: generateToken(admin._id),
        });
      } else {
        res.json({ success: false, message: "Invalid credentials" });
      }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getAdmin = async (req, res) => {
  try {
    const admin = req.admin;
    res.json({ success: true, admin });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
