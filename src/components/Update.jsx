import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Update = () => {

  const nav=useNavigate()
  const location=useLocation()
  const {id,UserName,Name,Email}=location.state;

  useEffect(()=>{
     setValue("UserName",UserName)
     setValue("Name",Name)
     setValue("Email",Email)
  },[])
  const schema=yup
  .object()
  .shape({
    UserName:yup.string().required().min(5).max(25),
    Name:yup.string().required().min(3).max(25),
    Email:yup.string().required().email().min(5).max(25),
  })

  const {register,handleSubmit,setValue,formState:{errors}}=useForm({
    resolver:yupResolver(schema)
  })

  const handleUpdate=async(data)=>{
     const result=await axios.put(`http://localhost:3000/user/${id}`,data)
     if(result){
      nav('/')
     }
  }

  return (
    <>
      <div className="row">
        <div className="col-sm-4"></div>
        <div className="col-sm-4 mt-3 border border-1 rounded">
          <h1 className='text-center mt-3'>Update<span className='text-danger'>Form#</span></h1>
          <form onSubmit={handleSubmit((data)=>handleUpdate(data))}>
            <input {...register("UserName")} type="text" className='form-control mt-3' placeholder='Enter your UserName' />
            {errors.UserName && <p className='text-danger mt-3'>{errors.UserName.message}</p> }
            <input {...register("Name")} type="text" className='form-control mt-3' placeholder='Enter your Name' />
             {errors.Name && <p className='text-danger mt-3'>{errors.Name.message}</p> }
            <input {...register("Email")} type="email" className='form-control mt-3' placeholder='Enter your Email' />
             {errors.Email && <p className='text-danger mt-3'>{errors.Email.message}</p> }
            <input type="Submit" value="Update" className='form-control mt-3 btn btn-warning text-light mb-3' />
          </form>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  )
}

export default Update
