import React,{useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';



function  Create  () {

  
  const [name,setName] = useState('');
  const [age,setAge] = useState('');
  const [email,setEmail] = useState('');


  const navigate = useNavigate();



  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('https://69bebec717c3d7d97792e189.mockapi.io/crud',{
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
        <h1>Create Data</h1>
      </div>

      <form onSubmit={handleSubmit}>

        <div className='form-group'>
          <label>Enter Name :</label>
          <input type='text' className='form-control ' onChange={(e) => setName(e.target.value)} placeholder='Enter Name' />

        </div>
        <div className='form-group'>
          <label>Enter Age :</label>
          <input type='number' className='form-control' onChange={(e) => setAge(e.target.value)}  placeholder='Age' />

        </div>
        <div className='form-group'>
          <label>Enter Email:</label>
          <input type='email' className='form-control' onChange={(e) => setEmail(e.target.value)}  placeholder='Email' />

        </div>
        <br />
        <div className='d-grid'>
          <input type='submit' className='btn btn-primary' value='Submit' />
        </div>
        
      </form>

      {name} 
      <br/>
      {age} 
      <br/>
      {email}
    </div>

   </div>


   </>
  )
}

export default Create