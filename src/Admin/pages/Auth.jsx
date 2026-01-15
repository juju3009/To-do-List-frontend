import React from 'react'
import {Button,TextInput,Checkbox,Label} from 'flowbite-react'
import { ToastContainer, toast } from 'react-toastify';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { loginUserAPI, registerUserAPI } from '../../services/allAPIs';

function Auth({register}) {
  const [userData, setUserData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();


  const handleRegister = async () => {
    if (!userData.name || !userData.email || !userData.password) {
      toast.warn("Please Fill All The Fields", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        theme: "dark",
      });
      return;
    }

    try {
      const response = await registerUserAPI(userData);
      console.log(response);

      if (response.status === 201) {
        toast.success("Registration Successful!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          theme: "dark",
        });

        setUserData({name: " ",email: " ",password: " " });

        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        toast.error("User Already Exists!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          theme: "dark",
        });
      }
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Registration Failed! Please Try Again.", {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  const handleLogin = async () => {
    if (!userData.email || !userData.password) {
      toast.warn("Please Fill All The Fields", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        theme: "dark",
      });
      return;
    }

    try {
      const response = await loginUserAPI(userData);
      console.log(response);

      if (response.status === 200) {
        sessionStorage.setItem("userDetails", JSON.stringify(response.data.user));
        sessionStorage.setItem('token', JSON.stringify(response.data.token))
        toast.success("Login Successful!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          theme: "dark",
        });

        if (response.data.user.role == "BookStoreAdmin") {
          setTimeout(() => {
            navigate('/admin-dashboard')
          }, 4000)
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard')
          }, 4000)

        }
        setUserData({ email: "", password: "" });
      } else {
        toast.error("Invalid Credentials!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          theme: "dark",
        });
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Login Failed! Please Try Again.", {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };





  return (
    <div>
  <div className="min-h-screen flex items-center bg-black-100/90 justify-center bg-cover bg-center"style={{ backgroundImage: "url('https://stock.adobe.com/search?k=login+background+images')" }}>
      <form className="w-full max-w-md  backdrop-blur-md bg-white/30 p-4 rounded-xl p-6 rounded-xl shadow-lg grid gap-4">
        
        <h2 className="text-3xl font-bold font-dancing-script text-center">
          {register ? ' Register' :'Login'}
        </h2 >

        {register && (
          <input  type="text" onChange={(e)=>setUserData({...userData,name:e.target.value})}  placeholder="User Name" className="border p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-black-700 focus:border-black-800" />
        )}

        <input type="email" onChange={(e)=>setUserData({...userData,email:e.target.value})} placeholder="Email" className="border p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-black-700 focus:border-black-800" />

        <input type="password" onChange={(e)=>setUserData({...userData,password:e.target.value})} placeholder="Password" className="border p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-black-700 focus:border-black-800" />
 {register ? <Button  onClick={handleRegister} type='button' className="bg-black hover:bg-gray-800 text-white py-2 rounded-md shadow-md border border-black-800 transition">
Sign Up
</Button> :<Button onClick={handleLogin} type='button'  className="bg-black hover:bg-gray-800 text-white py-2 rounded-md shadow-md border border-black-800 transition">
 Sign In

</Button>
 }



        {register && (
          <p className="text-center text-sm"> Already a User?{" "}<a href="/login" className="text-blue-600 hover:underline">Login</a></p>
        )}

        {!register && (
          <p className="text-center text-sm">New User?{" "}<a href="/register" className="text-blue-600 hover:underline">Register </a></p>
        )}
      </form>
      <ToastContainer
      position="top-center"
autoClose={3000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark" />
    </div>
    
    </div>
  )
}

export default Auth