import React, { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../../utils/validate";

const Login = () => {
  const [signIn, setSignIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null)

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const handleButtonClick = ()=>{
    
    const message = checkValidData(name.current.value,email.current.value, password.current.value)
    
    setErrorMessage(message)
  }

  const toggleSignIn = () => {
    setSignIn(!signIn);
  };

  return (
    <div>
      <Header />
      <div className="absolute ">
        <img
          className="w-full"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/8e4a7625-f942-48f5-a9b0-d470b772bc8c/web/IN-en-20251215-TRIFECTA-perspective_a8575e53-99ab-4f16-a2d6-c037acaf12a6_medium.jpg"
        />
      </div>
      <form onSubmit={(e)=> e.preventDefault()} className="p-12 w-3/12 h-2/3 absolute m-24 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg opacity-85 ">
        <h1 className="font-semibold  text-white text-4xl py-4">
          {signIn ? "Sign In" : "Sign Up"}
        </h1>
        { !signIn && <input
        ref={name}
          type="text"
          placeholder="Full Name"
          className="p-4 my-4 w-full bg-gray-700 rounded-lg"
        />}
        <input
        ref={email}
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-700 rounded-lg"
        />
       
        <input
        ref={password}
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-700 rounded-lg"
        />
        <p className="text-red-600 text-lg font-semibold">{errorMessage}</p>
        <button className="p-4 my-6 bg-red-600 w-full rounded-lg cursor-pointer" onClick={handleButtonClick}>
          {signIn ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4">
          {signIn ?  "New to Netflix?" : "Already registered?"}{" "}
          <span
            className="cursor-pointer hover:underline"
            onClick={toggleSignIn}
          >
            {signIn ? "Sign Up" : "Sign-In Now"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
