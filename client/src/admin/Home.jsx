import React from "react";
import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const Home = () =>{

    const Show = () =>{
        if(document.getElementById('navbar').style.display === 'block'){
            document.getElementById('navbar').style.display = 'none';
        }else{
            document.getElementById('navbar').style.display = 'block';
        }
    }

    return(
        <>
           <section>
                <div className="container-fluid">
                    <div className="row">
                       <div className="col-lg-12 col-md-12 col-sm-12 p-0 m-0">
                            <div className="btn">
                                <button id="btn" onClick={Show}><FaBars /></button>
                            </div>
                            <div id="navbar">
                                <nav>
                                    <ul>
                                        <li id="active"><NavLink to={'/admin'} className={'adminnav'}>Dashboard</NavLink></li>
                                        <li><NavLink to={'/admin/Create'} className={'adminnav'}>Create</NavLink></li>
                                        <li><NavLink to={'/admin/View'} className={'adminnav'}>View</NavLink></li>
                                    </ul>
                                </nav>
                            </div>
                       </div>
                    </div>
                </div>
           </section>
        </>
    )
}

export default Home