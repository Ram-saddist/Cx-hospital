import React, { useState, useEffect } from 'react'
import axios from 'axios'
export default function Register() {
  const [formData,setFormData]=useState({
    name:"",
    age:0,
    gender:"",
    weight:"",
    disease:"",
    doctor:{}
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
  

  function handleRegister(e){
    e.preventDefault()
    console.log(formData)
  }

  return (
    <div class='container'>
      <div class="row">
        <form class="col-12 col-md-6" onSubmit={handleRegister}>
          <div class="mb-3">
            <label for="name" class="form-label">Name</label>
            <input 
              type="text" 
              class="form-control" 
              name="name" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div class="mb-3">
            <label for="weight" class="form-label">Weight</label>
            <input 
              type="text" 
              class="form-control" 
              name="weight" 
              onChange={handleChange}/>
          </div>
          <div class="mb-3">
            <label for="doc-name" class="form-label">Doctor Name</label>
            <select name="doctorName" onChange={handleChange} class="form-control" >
              <option value="">Select doctor</option>
              {
                doctors.map((i)=>(
                  <option key={i.id}>{i.name}</option>
                ))
              }
            </select>
            </div>
          <div class="mb-3">
            <label for="age" class="form-label">Age</label>
            <input 
              type="text" 
              class="form-control" 
              name="age" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
          </div>
          <div class="mb-3">
            <label for="Gender" class="form-label">Gender</label>
            <input 
              type="text" 
              class="form-control" 
              name="gender" 
              onChange={handleChange}/>
          </div>
          <div class="mb-3">
            <label for="Disease" class="form-label">Disease</label>
            <input 
              type="text" 
              class="form-control" 
              name="disease" 
              onChange={handleChange}/>
          </div>
          

          <button type="submit" class="btn btn-primary">Submit</button>
        </form>
      </div>
    </div>
  )
}