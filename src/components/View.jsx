import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const View = () => {

  const [data, setData] = useState([]);
  const nav=useNavigate()
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const result = await axios.get("http://localhost:3000/user")
    setData(result.data)
  }


  const handleDelete=async(id)=>{
    const result=await axios.delete(`http://localhost:3000/user/${id}`)
      fetchData()
  }

  const handleEdit=(item)=>{
    nav('/edit' ,{state:item})
  }
  
  return (
    <>
      <div className="row">
        <div className="col-sm-2"></div>
        <div className="col-sm-8">
          <h1 className='text-center mt-3'>Table<span className='text-danger'>Data#</span></h1>
          <table className='table mt-3'>
            <thead className='table-dark'>
              <tr>
                <th>Sr.No.</th>
                <th>UserName</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                data?.map((item, index) => {
                 return(
                   <>
                    <tr key={item.key}>
                      <td>{index+1}</td>
                      <td>{item?.UserName}</td>
                      <td>{item?.Name}</td>
                      <td>{item?.Email}</td>
                      <td>
                        <button onClick={()=>handleDelete(item.id)} className='btn btn-danger me-2'>Delete</button>
                        <button onClick={()=>handleEdit(item)} className='btn btn-warning text-light'>Edit</button>
                      </td>
                    </tr>
                  </>
                 )
                })
              }
            </tbody>
          </table>
        </div>
        <div className="col-sm-2"></div>
      </div>
    </>
  )
}

export default View
