import React, { useContext, useState } from 'react'
import { AppContext } from '../Context/AppContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddAgent = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [number, setNumber] = useState('')
  const [password, setPassword] = useState('')

  const {backendUrl, setAdminToken, adminToken} = useContext(AppContext)

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
     try {
      const { data } = await axios.post(backendUrl + "/api/agent/add", {
        email,
        password,
        number,
        name
      }, {headers:{token:adminToken}});
      if (data.success) {
        toast.success("Agent Added");
        setEmail('')
        setNumber('')
        setName('')
        setPassword('')
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className={`min-h-screen px-10 py-10 flex flex-col gap-8`}
    >
      <h1 className="text-5xl max-md:text-3xl max-lg:text-4xl max-lg:pt-3 font-bold">
        Add Agent
      </h1>
      <p className="text-gray-500">Add agents here</p>

      <div className={`lg:w-2/7 w-full`}>
        <form
          onSubmit={(e) => onSubmitHandler(e)}
          className="flex flex-col gap-6"
          action=""
        >
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-xl font-semibold">Name</span>
            <input
              className="w-full lg:w-full h-12 border rounded-md p-3 bg-gray-100"
              placeholder="Enter Agent Name"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </label>
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-xl font-semibold">Email</span>
            <input
              className="w-full p-2 h-12 border rounded-md bg-gray-100"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder='Enter Agent Email'
              required
            />
          </label>
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-xl font-semibold">Number</span>
            <input
              className="w-full p-2 h-12 border rounded-md bg-gray-100"
              type="number"
              onChange={(e) => setNumber(e.target.value)}
              value={number}
              placeholder='Enter Agent Number'
              required
            />
          </label>
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-xl font-semibold">Password</span>
            <input
              className="w-full p-2 h-12 border rounded-md bg-gray-100"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder='Enter Password'
              required
            />
          </label>
          <input type="submit" className='bg-blue-400 h-10 text-white font-semibold   hover:bg-blue-600' />
        </form>
      </div>
    </div>
  )
}

export default AddAgent