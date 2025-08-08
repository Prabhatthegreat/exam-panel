import React from "react";
import Home from "./Home";
import { useState } from "react";
import { useRef } from "react";
import Swal from 'sweetalert2';
import { addUser } from "../service/api.js";

const Create = () =>{

    const [user, setUser] = useState({
        name:'',
        mobile:'',
        image:''
    });

    // for other
    const onValueChange = (e) =>{
        setUser({...user, [e.target.name] : e.target.value});
        console.log(user);
    }

    // for image
    const fileData = (e) =>{
        setUser({...user, image : e.target.files[0]});
    }

    // submit data
    const validName = useRef(null);
    const submitData = async (e) =>{
        e.preventDefault();
        // validation
        if(!user.name){
            alert("Enter Your Name !");
            validName.current.focus();
        }else if(!user.mobile){
            alert("Enter Mobile !");
        }else if(user.mobile.length !== 10){
            alert("Enter 10 Digit Mobile")
        }else if(!user.image){
            alert("Please Uplaod Image !");
        }else{
            const formData = new FormData();
            formData.append('image', user.image, user.image.name);
            formData.append('name', user.name);
            formData.append('mobile', user.mobile);
            try{
                const res = await addUser(formData);
                if(res.status === 201){
                    Swal.fire({
                        title: "Success!",
                        text: res.data,
                        icon: "success"
                    });
                    setTimeout((function(){
                        window.location.reload();
                    }), 2000);
                }else{
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Something went wrong!",
                    });
                    setTimeout((function(){
                        window.location.reload();
                    }), 2000);
                }
            }catch(error){
                console.log("error while inserting data", error);
            }
        }
    }

    return(
        <>
            <Home />
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-3 col-sm-12"></div>
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            <div className="form p-3">
                                <h6>Fill User Details</h6><hr></hr>
                                <form>
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label">Name <sup><span style={{color:'red'}}>*</span></sup></label>
                                        <input type="text" name="name" onChange={onValueChange} ref={validName} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter Name" />
                                    </div>
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label">Mobile <sup><span style={{color:'red'}}>*</span></sup></label>
                                        <input type="text" name="mobile" onChange={onValueChange} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter Mobile" />
                                    </div>
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label">Image <sup><span style={{color:'red'}}>*</span></sup></label>
                                        <input type="file" name="image" onChange={fileData} accept="image/jpg, image/png, image/jpeg" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter Mobile" />
                                    </div>
                                    <div className="row">
                                        <div className="col-12">
                                            <div style={{display:'block', float:'right'}}>
                                                <button type="submit" onClick={submitData} className="btn btn-primary">Submit</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Create