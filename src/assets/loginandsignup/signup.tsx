import {useForm} from 'react-hook-form';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type FormData = {
  username: string;
  email: string;
  password: string;
  cpassword: string;
};

export default function Signup(){
  const {register, handleSubmit, formState: {errors}, watch} = useForm<FormData>();
  const password = watch("password");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (signUpData:FormData) => {
    try {
      // Remove confirm password before sending to server
      const { cpassword, ...dataToSend } = signUpData;
      const res = await axios.post('http://localhost:3007/profile', dataToSend);
      console.log(res.data);
      
      // Auto-login the user after signup
      login(res.data);
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch(error) {
      console.log(error);
      alert('Signup failed. Please try again.');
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
    <label className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
    <input {...register("email", {required: 'email cannot be empty', pattern: {value:/^\S+@\S+$/i, message:"Invalid Email format"}})} type="email" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
    {errors.email && (<p className="text-red-500 text-sm">{errors.email.message}</p>)}
  </div>
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
    <input {...register("password", {required: 'Password cannot be empty', minLength: {value:6, message:"Minimum 6 characters are necessary"}})}  type="text" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
    {errors.password?.message && (<p className="text-red-500 text-sm">{errors.password.message}</p>)}
  </div><div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Confirm password</label>
    <input {...register("cpassword", {required: 'Please  confirm your password', validate: (cpassword) => cpassword === password || "Password do not match"})} type="password" id="cpassword" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
    {errors.cpassword?.message && (<p className="text-red-500 text-sm">{errors.cpassword.message}</p>)}
  </div>
  <button className="block mx-auto bg-blue-500 text-white px-4 py-2 rounded-lg">
    Submit
  </button>
  </form>
        </div>
    )
}