import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [loginFormData,setLoginFormData]=useState({
    email:"", password:""
  })
  const navigate=useNavigate()
  function handleChange(e){
    setLoginFormData((prev)=>({
        ...prev,
        [e.target.name]:e.target.value
    }))
  }
  function handleLogin(e){
    e.preventDefault()
    axios.post("https://doc-back.onrender.com/login",loginFormData)
      .then((res)=>{
        console.log(res)
      })
  }
  return (
    <div className='container'>
      <div className="row">
        <form onSubmit={handleLogin} className="col-md-6">
          <div className="mb-3">
            <label for="exampleInputEmail1" className="form-label">Email address</label>
            <input 
              type="email" 
              name="email" 
              className="form-control" 
              id="exampleInputEmail1" 
              aria-describedby="emailHelp" 
              onChange={handleChange}/>
           
          </div>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Password</label>
            <input 
              type="password" 
              name="password" 
              className="form-control" 
              id="exampleInputPassword1" 
              onChange={handleChange}/>
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    </div>
  )
}
