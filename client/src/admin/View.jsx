import React, { useEffect, useState } from "react";
import Home from "./Home";
import { getUsers } from "../service/api.js";
import { NavLink } from "react-router-dom";

const View = () =>{

    const [users, setUser] = useState([]);
    
    useEffect(() =>{
        getAllUsers();
    });

    const getAllUsers = async () =>{
        const res = await getUsers();
        setUser(res.data);
    } 

    return(
        <>
            <Home />
            <div className="container mt-5">
                <div className="row">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-header">
                                <h6 className="pt-2">All Users Details</h6>
                            </div>
                            <div className="card-body">
                                <table className="table table-responsive w-100 table-bordered">
                                    <thead>
                                        <tr>
                                            <th>Sno</th>
                                            <th>Name</th>
                                            <th>Mobile Number</th>
                                            <th>Status</th>
                                            <th style={{width:'150px'}}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            users.map((item,key) =>{
                                                return(
                                                    <tr>
                                                        <td>{key+=1}</td>
                                                        <td>{item.name}</td>
                                                        <td>{item.mobile}</td>
                                                        <td>
                                                            {item.status === 0 ? <span class="badge rounded-pill text-bg-success">Active</span> : <span class="badge rounded-pill text-bg-warning">In-active</span>}
                                                        </td>
                                                        <td>
                                                            <NavLink to={''}><span class="badge rounded-pill text-bg-primary">Edit</span></NavLink>
                                                            <NavLink to={''}><span class="badge rounded-pill text-bg-danger" style={{marginLeft:'7px'}}>Delete</span></NavLink>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default View