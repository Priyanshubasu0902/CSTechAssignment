import mongoose from "mongoose";

const agenSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required:true, unique: true },
  number: { type: Number, required: true, unique: true },
  password: { type: String, required: true },
});

const agent = mongoose.model("agent", agenSchema);

export default agent;
