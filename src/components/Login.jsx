import React, { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../utils/firebase";
import { BG_IMAGE } from "../../utils/constants";

const Login = () => {
  const [signIn, setSignIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const handleButtonClick = () => {
    const message = signIn
      ? checkValidData(null, email.current.value, password.current.value)
      : checkValidData(
          name.current.value,
          email.current.value,
          password.current.value
        );

    setErrorMessage(message);
    if (message) return;

    if (!signIn) {
      // Sign Up
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          console.log(userCredential.user);
        })
        .catch((error) => {
          setErrorMessage(error.code + " - " + error.message);
        });
    } else {
      // Sign In
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          console.log(userCredential.user);
        })
        .catch((error) => {
          setErrorMessage(error.code + " - " + error.message);
        });
    }
  };

  const toggleSignIn = () => {
    setSignIn(!signIn);
  };

  return (
    <div className="relative min-h-screen">
      <Header />

      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={BG_IMAGE}
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Login Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="
          p-8 sm:p-12
          w-[90%] sm:w-3/4 md:w-1/2 lg:w-3/12
          absolute
          top-24 sm:top-32
          left-0 right-0 mx-auto
          bg-black
          text-white
          rounded-lg
          opacity-85
        "
      >
        <h1 className="font-semibold text-3xl sm:text-4xl py-4">
          {signIn ? "Sign In" : "Sign Up"}
        </h1>

        {!signIn && (
          <input
            ref={name}
            type="text"
            placeholder="Full Name"
            className="p-4 my-4 w-full bg-gray-700 rounded-lg"
          />
        )}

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

        {errorMessage && (
          <p className="text-red-600 text-sm sm:text-lg font-semibold">
            {errorMessage}
          </p>
        )}

        <button
          className="p-4 my-6 bg-red-600 w-full rounded-lg cursor-pointer hover:bg-red-700 transition"
          onClick={handleButtonClick}
        >
          {signIn ? "Sign In" : "Sign Up"}
        </button>

        <p className="py-4 text-sm sm:text-base">
          {signIn ? "New to Netflix?" : "Already registered?"}{" "}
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
