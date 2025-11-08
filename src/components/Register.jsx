import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate= useNavigate()
  const [formData,setFormData]=useState({
    name:"",
    age:0,
    gender:"",
    weight:"",
    disease:"",
    email:"",
    password:"",
    doctor:{}//id, name, specialization
  })
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    axios.get("https://doc-back.onrender.com/doctors")
      .then((res) => {
        console.log(res)
        setDoctors(res.data)
      })
      .catch((err) => {
        console.log("error from register effect", err)
      })
  }, [])

  function handleChange(e){
    // console.log(e)
    setFormData((prev)=>({
      ...prev,
      [e.target.name]:e.target.value
    }))
  }

  function handleDoctorChange(e){
    console.log(e.target.value)
    const selectedDoctorId=Number(e.target.value)
    console.log(typeof selectedDoctorId)
    const selectedDoctor= doctors.find((i)=>i.id===selectedDoctorId)
    console.log(selectedDoctor)
    setFormData((prev)=>({
      ...prev,
      doctor:{
        id:selectedDoctorId, 
        name:selectedDoctor.name, 
        specialization:selectedDoctor.specialization
      }
    }))
  }
  

  function handleRegister(e){
    e.preventDefault()
    console.log(formData)
    axios.post("https://doc-back.onrender.com/patients",formData)
      .then((res)=>{
        console.log(res.data)
        alert("User added successfully")
        navigate("/login")
      })
      .catch((err)=>{
        console.log("error from regster post",err)
        alert("User added successfully")
        navigate("/login")
      })
  }

  return (
    <div className='container'>
      <div className="row">
        <form className="col-12 col-md-6" onSubmit={handleRegister}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input 
              type="text" 
              className="form-control" 
              name="name" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              name="email" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              name="password" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="weight" className="form-label">Weight</label>
            <input 
              type="text" 
              className="form-control" 
              name="weight" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="doc-name" className="form-label">Doctor Name</label>
            <select name="doctorName" onChange={handleDoctorChange} className="form-control" >
              <option value="">Select doctor</option>
              {
                doctors.map((i)=>(
                  <option value={i.id} key={i.id}>
                    {i.name} -{i.specialization}
                  </option>
                ))
              }
            </select>
            </div>
          <div className="mb-3">
            <label htmlFor="age" className="form-label">Age</label>
            <input 
              type="text" 
              className="form-control" 
              name="age" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="Gender" className="form-label">Gender</label>
            <input 
              type="text" 
              className="form-control" 
              name="gender" 
              onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label htmlFor="Disease" className="form-label">Disease</label>
            <input 
              type="text" 
              className="form-control" 
              name="disease" 
              onChange={handleChange}/>
          </div>
          

          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    </div>
  )
}