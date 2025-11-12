import React from "react";
import { Link } from "react-router-dom";
import "../App.css"
export default function LandingPage(){
    return(
        <div className="landingPageContainer">
            <nav>
                <div className="navHeader">
                    <h2>Apna video call</h2>
                </div>
                <div className="navList">
                    <p>Join as Guest</p>
                    <p>Register</p>
                    <div role="button">
                        <p>Login</p>
                    </div>
                </div>
            </nav>
            <div className="landingMainContainer">
                <div className="leftSection">
                    <h1><span style={{color:"#FF9839"}}>Connect</span> with your</h1>
                    <h1>Loved Ones</h1>
                    <h3>Cover a distance by Apna Video Call</h3>
                    <div role="button">
                    <Link to={"/auth"}>Get Started</Link>
                    </div>
                </div>
                <div className="rightSection">
                    <img src="./mobile.png" alt="" />
                </div>
            </div>
        </div>
    )
}