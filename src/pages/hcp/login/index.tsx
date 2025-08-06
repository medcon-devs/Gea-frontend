'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AxiosError } from 'axios';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Layout from '@/components/Layout';
import { toast } from 'react-hot-toast';
import api from '@/utils/apiClient';
import routes from '@/utils/apiRoutes';
const images = ['/images/login/image1.jpg', '/images/login/image2.jpg', '/images/login/image3.jpg', '/images/login/image4.jpg']; // Put these in /public/
interface LoginFormValues {
    email: string;
    password: string;
    remember: boolean;
  }


export default function LoginPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>();

  
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    console.log("Header token:", savedToken);
    if (savedToken) {
    router.replace('/hcp/home');
  }
  }, []);


  const onSubmit = async (data: LoginFormValues) => {
    console.log("Login data submitted:", data);

    const {
    email,
    password,
  } = data;

  const payload = {
    email,
    password,
  }

  console.log('Payload to be sent:', payload);

  try {
      const response = await api.post(routes.login, payload);

       const user = response.data.data.user;
  const token = response.data.data.token;

  // Store user and token
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);

      toast.success('Login successful! Redirecting...', {
        duration: 2000,
      });

      setTimeout(() => {
        router.replace('/hcp/home');
      }, 2000);
    } catch (error: unknown) {
  if (error instanceof AxiosError) {
    toast.error(error.response?.data?.message || 'Something went wrong');
  } else {
    toast.error('Something went wrong');
  }
}
  };

  const onForgotPassword = async(data: LoginFormValues) => {
    console.log("Forgot Password Email:", data.email);
    const {
    email,
  } = data;

  const payload = {
    email,
  }

  console.log('Payload to be sent:', payload);
  try {
      const response = await api.post(routes.forget, payload);
      toast.success('Password Reset email send successful!', {
        duration: 2000,
      });
    } catch (error: unknown) {
  if (error instanceof AxiosError) {
    toast.error(error.response?.data?.message || 'Something went wrong');
  } else {
    toast.error('Something went wrong');
  }
}
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout>
    <div className="min-h-screen flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#E0E6ED]">
      {/* Left Side */}
      <div className="w-full sm:max-w-2xl mt-15">
      {showForgotPassword ? (
        // ---------------- Forgot Password Form ----------------
        <form onSubmit={handleSubmit(onForgotPassword)} className="space-y-5">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">Forgot Your Password?</h1>
          <p className="text-sm text-gray-600">
            Enter the e-mail associated with the account that you wish to reset the password for.
          </p>

          <div>
            <label className="block text-sm mb-1 text-gray-600">Email Address</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full  px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full sm:w-1/2 bg-[#149CD4] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-3xl border-2 border-[#149CD4] hover:bg-blue-700 transition whitespace-nowrap"
          >
            Send reset email
          </button>

          <p className="text-sm text-center text-blue-600 cursor-pointer hover:underline" onClick={() => setShowForgotPassword(false)}>
            Back to Login
          </p>
        </form>
      ): (
        <div className="max-w-2xl w-full ">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">Login to Your Account</h1>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm mb-1 text-gray-600">Email Address</label>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Enter a valid email address',
                  },
                })}
                className="w-full  px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            <div className="relative">
              <label className="block text-sm mb-1 text-gray-600">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', {
                  required: 'Password is required',
                })}
                className="w-full  px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 cursor-pointer text-gray-500"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>
            <div className="flex items-center justify-between text-sm">
    <label className="flex items-center space-x-2">
      <input type="checkbox" {...register("remember")} className="accent-blue-600" />
      <span className="text-gray-600">Remember Me</span>
    </label>
    <span
              className="text-blue-600 hover:underline cursor-pointer"
              onClick={() => setShowForgotPassword(true)}
            >
              Forgot Password?
            </span>
  </div>

            <button
              type="submit"
              className="w-full sm:w-1/2 bg-[#149CD4] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-3xl border-2 border-[#149CD4] hover:bg-blue-700 transition whitespace-nowrap">
              Login
            </button>
          </form>

          <p className="text-sm text-start mt-6 text-gray-600">
            Don’t have an account?{' '}
            <Link
              href="/hcp/signup"
              className="font-medium hover:underline"
              style={{ color: '#005ad2' }}
            >
              Register Now
            </Link>
          </p>
        </div>
      )
    }
      </div>

      {/* Right Side */}
              <div className="w-full md:w-1/2 flex items-start justify-center p-8 hidden sm:block w-full">
                <div className="block">
                  <img
                    src="/images/register/register-logo-big.png" 
                    alt="Right Side"
                    width={500} 
                    height={700} 
                    className="object-contain"
                  />
                </div>
              </div>
    </div>
    </Layout>
  );
}
