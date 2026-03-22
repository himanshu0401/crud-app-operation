import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Read() {
  const [apiData, setApiData] = useState([]);

  function getData() {
    axios
      .get("https://69bebec717c3d7d97792e189.mockapi.io/crud")
      .then((res) => {
        setApiData(res.data);
      }).catch((err) => {
      console.log(err);
    });
  }
  function handleDelete(id) {
    axios.delete(`https://69bebec717c3d7d97792e189.mockapi.io/crud/${id}`).then(() => {
      getData();
    });
  }

  function setDataToStorage(id, name, age, email) {
    localStorage.setItem('id', id);
    localStorage.setItem('name', name);
    localStorage.setItem('age', age);
    localStorage.setItem('email', email);
  }








  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <div className="mb-2 mt-2">
            <Link to="/create">
            <button className="btn btn-primary">Create New Data</button>
            </Link>
          </div>
          <table className="table table-bordered table-striped table-dark table-hover">
            <thead>
              <tr>
                <th>id</th>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>edit</th>
                <th>delete</th>
              </tr>
            </thead>
            <tbody>
              {apiData.map((data) => {
                return (
                  <>
                    <tr>
                      <td>{data.id}</td>
                      <td>{data.e_name}</td>
                      <td>{data.e_age}</td>
                      <td>{data.e_email}</td>
                      <td>
                        <Link to ='/edit'>
                        <button className="btn btn-primary" onClick={() => setDataToStorage(data.id,data.e_name,data.e_age,data.e_email)}>Edit</button>
                        </Link>
                      </td>
                      <td>
                        <button className="btn btn-danger" onClick={() =>{if(window.confirm("Are You Sure To Delete Data ??")){handleDelete(data.id)}} }>Delete</button>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Read;
