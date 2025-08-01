import bcrypt from "bcrypt";
import agentModel from "../models/Agent.js";

export const addAgent = async (req, res) => {
  const { name, email, number, password } = req.body;

  if (name==='' || email==='' || number==='' || password==='') {
    return res.json({ success: false, message: "Missing Details" });
  }

  try {
    const agentExists = await agentModel.findOne({ email });
    if (agentExists) {
      return res.json({
        success: false,
        message: "Agent already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const agent = await agentModel.create({
      name,
      password: hashPassword,
      email,
      number,
    });

    res.json({
      success: true,
      agent: {
        _id: agent._id,
        name: agent.name,
        email: agent.email,
        number: agent.number
      },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const getAgent = async (req, res) => {
 
};
