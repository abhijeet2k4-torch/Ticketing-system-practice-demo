import {useForm} from 'react-hook-form'
import { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type FormData = {
  username: string;
  password: string;
};

export default function Login(){
  const [isVisible, setIsVisible] = useState(false);
  const [incorrectPassword, setIncorrectPassword] = useState(false);
  const {register, handleSubmit, formState: {errors}} = useForm<FormData>();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (loginData:FormData) => {
    try {
      const res = await axios.get('http://localhost:3007/profile',{params: {username: loginData.username}});
      const user = res.data[0]
      if (!user) {
        alert("User not found")
        return
      }
      if (user.password !== loginData.password) {
        setIncorrectPassword(true);
        return
      }
      // Use context to login
      login(user);
      // Redirect to dashboard content
      navigate('/dashboard/content');
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred. Please try again.');
    }
  }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="max-w-sm mx-auto" noValidate>
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Your username</label>
    <input {...register("username", {required: 'Username cannot be empty'})} type="username" id="username" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="username" required />
    {errors.username && (<p className="text-red-500 text-sm">{errors.username.message}</p>)}
  </div>
  <div className="mb-5">
  <label className="block mb-2.5 text-sm font-medium text-heading">
    Your password
  </label>

  <div className="relative">
    <input
      {...register("password", {
        required: "Password cannot be empty",
        minLength: {
          value: 6,
          message: "Minimum 6 characters are necessary",
        },
      })}
      type={isVisible ? "text" : "password"}
      id="password"
      placeholder="••••••••"
      className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base block w-full px-3 py-2.5 pr-10 shadow-xs"
    />

    <button
      type="button"
      onClick={() => setIsVisible(!isVisible)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
    >
      {isVisible ? (
        <i className="fa-solid fa-eye-slash"></i>
      ) : (
        <i className="fa-solid fa-eye"></i>
      )}
    </button>
  </div>

  {errors.password?.message && (
    <p className="text-red-500 text-sm">
      {errors.password.message}
    </p>
  )}

  {incorrectPassword && (
    <p className="text-red-500 text-sm">
      Incorrect password
    </p>
  )}
</div>
  <button className="block mx-auto bg-blue-500 text-white px-4 py-2 rounded-lg">
    Submit
  </button>
</form>
        </div>
    )
}