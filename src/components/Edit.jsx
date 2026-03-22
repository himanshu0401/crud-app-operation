import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Edit() {

  const[id,setId] = useState(0);
  const[name,setName] = useState('');
  const[age,setAge] = useState('');
  const[email,setEmail] = useState('');

  
  const navigate = useNavigate();

  useEffect(() => {
    setId(localStorage.getItem('id'));
    setName(localStorage.getItem('name'));
    setAge(localStorage.getItem('age'));
    setEmail(localStorage.getItem('email'));
  },[])


  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`https://69bebec717c3d7d97792e189.mockapi.io/crud/${id}`, {
      e_name:name,
      e_age:age,
      e_email:email
    }).then(() => {
      navigate('/');


  

    }).catch((err) => {
      console.log(err);
    });
  }









  return (
    <>
   <div className='row'>
    <div className='col-md-4'>
      <div className='mb-2 mt-2'>
      <Link to="/">
            <button className="btn btn-primary">Read Data</button>
            </Link>
            </div>


      <div className='bg-primary p-4 text-center'>
        <h1>Updata Data</h1>
      </div>

      <form  onSubmit={handleUpdate}>

        <div className='form-group'>
          <label>Enter Name :</label>
          <input type='text' className='form-control ' value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter Name' />

        </div>
        <div className='form-group'>
          <label>Enter Age :</label>
          <input type='number' className='form-control' value={age} onChange={(e) => setAge(e.target.value)} placeholder='Age' />

        </div>
        <div className='form-group'>
          <label>Enter Email:</label>
          <input type='email' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />

        </div>
        <br />
        <div className='d-grid'>
          <input type='submit' className='btn btn-primary' value='Update' />
        </div>
        
      </form>

    
    </div>

   </div>


   </>
   
  )
}

export default Edit