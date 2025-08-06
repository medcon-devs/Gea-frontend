'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { AxiosError } from 'axios';
import { useForm, Controller } from 'react-hook-form';
import { countries } from '@/utils/countries';
import 'react-phone-input-2/lib/style.css';
import dynamic from 'next/dynamic';
import { Eye, EyeOff } from 'lucide-react';
import Layout from '@/components/Layout';
import api from '@/utils/apiClient';
import routes from '@/utils/apiRoutes';





const PhoneInput = dynamic(() => import('react-phone-input-2'), { ssr: false });

const images = ['/images/login/image1.jpg', '/images/login/image2.jpg', '/images/login/image3.jpg', '/images/login/image4.jpg'];

export default function SignUpPage() {
  const [index, setIndex] = useState(0);

  const insterestoptions = [
    { value: 'live-webinars', label: 'Live webinars' },
    { value: 'cme-credits', label: 'CME Credits' },
    { value: 'study-resources', label: 'Study Resources' },
    { value: 'research-collaborations', label: 'Research Collaborations' },
    { value: 'clinical-case-discussions', label: 'Clinical Case Discussions' },
    { value: 'other', label: 'Other' },
  ];

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  interface FormValues {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string | number;
    profession: { value: string; label: string };
    specialization: { value: string; label: string };
    country: { value: string; label: string };
    referrer: { value: string; label: string };
    interests: string[];
    selectedValue: { value: string; label: string };
    agree: boolean;
    subscribe: boolean;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    watch,
    setValue,
  } = useForm<FormValues>({
    defaultValues: {
      phone: '',
      interests: [],
    }
  });

  
 

//   const onSubmit = async (data: FormValues) => {
//     console.log("data", data)
// };

const onSubmit = async (data: FormValues) => {
  console.log('Original data:', data);

  const {
    fullName,
    email,
    password,
    phone,
    profession,
    specialization,
    country,
    referrer,
    interests,
    subscribe,
  } = data;

  // Map interests array into individual boolean flags
  const payload = {
    name: fullName,
    email,
    password,
    phone,
    profession,
    specialization,
    country,
    heard_about: referrer,
    subscribed_newsletter: subscribe,
    live_webinars: interests.includes('live-webinars'),
    cme_credits: interests.includes('cme-credits'),
    research_collaborations: interests.includes('research-collaborations'),
    clinical_case_discussions: interests.includes('clinical-case-discussions'),
    study_resources: interests.includes('study-resources'),
  };

  console.log('Payload to be sent:', payload);

  try {
      const response = await api.post(routes.register, payload);

      toast.success('Registration successful! Redirecting...', {
        duration: 2000,
      });

      setTimeout(() => {
        router.push('/hcp/login');
      }, 2000);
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
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">Register now</h1>
          <p className="text-sm  text-gray-800 mb-6"> Kindly fillup the details to complete registration</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm mb-1 text-gray-600">Full Name</label>
              <input
                {...register('fullName', { required: 'Full Name is required' })}
                className="w-full  px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
              {errors.fullName?.message && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-600">Email Address</label>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email format',
                  },
                })}
                className="w-full  px-4 py-2 rounded-md bg-white text-gray-600"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <label className="block text-sm mb-1 text-gray-600">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters long',
                  },
                })}
                className="w-full  px-4 py-2 rounded-md pr-10 bg-white text-gray-600"
              />
              <div
                className="absolute right-3 top-9 cursor-pointer text-gray-500"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password.message}</p>
              )}
            </div>

            <div className="relative mt-4">
              <label className="block text-sm mb-1 text-gray-600">Confirm Password</label>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                {...register('confirmPassword', {
                  required: 'Confirm Password is required',
                  validate: (val) => val === watch('password') || 'Passwords do not match',
                })}
                className="w-full  px-4 py-2 rounded-md pr-10 bg-white text-gray-600"
              />
              <div
                className="absolute right-3 top-9 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full relative">
                <label className="block text-sm mb-1 text-gray-600">Profession / Role</label>
                <select
                  {...register('profession', { required: 'Please select your profession' })}
                  className="w-full px-4 py-2 pr-10 rounded-md bg-white appearance-none text-gray-600"
                  defaultValue=""
                >
                  <option value="" disabled>select</option>
                  <option value="doctor">Doctor</option>
                  <option value="nurse">Nurse</option>
                  <option value="pharmacist">Pharmacist</option>
                  <option value="admin">Administrator</option>
                  <option value="other">Other</option>
                </select>
                <img
                  src="/images/register/dropdown-arrow.svg"
                  alt="dropdown icon"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 mt-3"
                />
                {errors.profession && <p className="text-red-500 text-sm mt-1">{errors.profession.message}</p>}
              </div>

              <div className="w-full relative">
                <label className="block text-sm mb-1 text-gray-600">Specialization</label>
                <select
                  {...register('specialization', { required: 'Please select your specialization' })}
                  className="w-full px-4 py-2 rounded-md bg-white appearance-none text-gray-600"
                  defaultValue=""
                >
                  <option value="" disabled>select</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="dermatology">Dermatology</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="pediatrics">Pediatrics</option>
                  <option value="general">General Practice</option>
                  <option value="other">Other</option>
                </select>
                <img
                  src="/images/register/dropdown-arrow.svg"
                  alt="dropdown icon"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 mt-3"
                />
                {errors.specialization && <p className="text-red-500 text-sm">{errors.specialization.message}</p>}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <div className="w-full relative">
                <label className="block text-sm mb-1 text-gray-600">Country</label>
                <select
                  {...register('country', { required: 'Country is required' })}
                  className="w-full px-4 py-2 rounded-md bg-white appearance-none text-gray-600"
                  defaultValue=""
                >
                  <option value="" disabled>select</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                <img
                  src="/images/register/dropdown-arrow.svg"
                  alt="dropdown icon"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 mt-3"
                />
                {errors.country && <p className="text-red-500 text-sm">{errors.country.message}</p>}
              </div>

              <Controller
                name="phone"
                control={control}
                rules={{ required: 'Phone number is required' }}
                render={({ field }) => (
                  <div className="w-full">
                    <label className="block text-sm mb-1 text-gray-600">Phone Number</label>
                    <PhoneInput
                      enableSearch={true}
                      value={field.value ? String(field.value) : ''}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      inputProps={{ name: 'phone' }}
                      country={'ae'} 
                      inputClass="!text-sm !w-full !pl-18 !py-5 !rounded-md !border !border-gray-300 focus:!border-[#00A6A6] focus:!ring-0 text-gray-600"
                      containerClass="!w-full !rounded-md !bg-white"
                      buttonClass="!border-r !border-gray-300 !px-3 !bg-white"
                      dropdownClass="!text-sm !bg-white !border !rounded-md text-gray-600"
                      searchClass="!text-sm"
                      searchNotFound="No results"
                      disableDropdown={false}
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                  </div>
                )}
              />
            </div>

            <div className="relative">
              <label className="block text-sm mb-1 text-gray-600">How did you hear about us?</label>
              <select
                {...register('referrer', { required: 'This field is required' })}
                className="w-full  px-4 py-2 rounded-md bg-white appearance-none text-gray-600"
                defaultValue=""
              >
                <option value="" disabled>select</option>
                <option value="linkedin">LinkedIn</option>
                <option value="facebook">Facebook</option>
                <option value="medcon-newsletter">Medcon Newsletter</option>
                <option value="friend">From a Friend</option>
                <option value="other">Other</option>
              </select>
              <img
                src="/images/register/dropdown-arrow.svg"
                alt="dropdown icon"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 mt-3 "
              />

              {errors.referrer && <p className="text-red-500 text-sm">{errors.referrer.message}</p>}
            </div>

            <div className="mt-4">
              <label className="block text-sm mb-1 text-black-600">I’m interested in:</label>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {insterestoptions.map((option) => (
                    <label key={option.value} className="flex items-center space-x-2 text-sm text-black">
                      <input
                        type="checkbox"
                        value={option.value}
                        checked={watch('interests')?.includes(option.value)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          const currentValues = watch('interests') || [];
                          const newValues = checked
                            ? [...currentValues, option.value]
                            : currentValues.filter((val) => val !== option.value);
                          setValue('interests', newValues, { shouldValidate: true });
                        }}
                        className="form-checkbox h-4 w-4 text-blue-600"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              {errors.interests && (
                <p className="text-red-500 text-sm mt-1">{errors.interests.message}</p>
              )}
            </div>

            <div className="mt-4">
              <label className="flex items-start space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  {...register('agree', { required: 'You must agree to the terms' })}
                  className="mt-1"
                />
                <span>
                  I agree to the{' '}
                  <a href="/terms" className="text-[#00A6A6] hover:underline" target="_blank" rel="noopener noreferrer">
                    Terms of Use
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-[#00A6A6] hover:underline" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.agree && <p className="text-red-500 text-sm">{errors.agree.message}</p>}
            </div>

            <div className="mt-2">
              <label className="flex items-start space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  {...register('subscribe')}
                  className="mt-1"
                />
                <span>Subscribe to newsletter / updates (optional)</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full sm:w-1/2 bg-[#149CD4] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-3xl border-2 border-[#149CD4] hover:bg-blue-700 transition whitespace-nowrap"
            >
              Submit Registration
            </button>
          </form>

          <p className="text-sm text-start mt-6 text-gray-600 mb-2">
            Already have an account?{' '}
            <Link
              href="/hcp/login"
              className="font-medium hover:underline "
              style={{ color: '#005ad2' }}
            >
              Log in
            </Link>
          </p>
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
