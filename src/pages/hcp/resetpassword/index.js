import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Layout from '@/components/Layout';
import api from '@/utils/apiClient';
import routes from '@/utils/apiRoutes';
import { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';

export default function ResetPasswordPage() {
  const router = useRouter();
  const { session_id } = router.query; // ✅ Pages Router way
  const [token, setToken] = useState('');
  const [email, setEmail] = useState('');
  const [newtoken, setNewtoken] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
// const fetchEmail = async () => {

//    if (typeof session_id === 'string') {
//       setToken(session_id);
//       console.log('Token from query:', session_id);
//     }
//       try {
//         const response = await api.get(routes.email, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setEmail(response.data.data.email);
//         setNewtoken(response.data.data.token);
//       } catch (error) {
//         console.error('Error fetching email:', error);
//         router.push('/hcp/login');
//       }
//     };



  useEffect(() => {
  const fetchEmail = async () => {
    if (typeof session_id !== 'string') return;

    try {
      const response = await api.get(routes.email, {
        headers: { Authorization: `Bearer ${session_id}` },
      });
      setEmail(response.data.data.email);
      setNewtoken(response.data.data.token);
    } catch (error) {
      console.error('Error fetching email:', error);
      router.push('/hcp/login');
    }
  };

  fetchEmail();
}, [session_id, router]);

  const onSubmit = async (data) => {
    try {
      await api.post(routes.updatepassword, { password: data.password }, {
        headers: { Authorization: `Bearer ${newtoken}` },
      });
      toast.success('Password reset successful! Redirecting...', { duration: 2000 });
      setTimeout(() => router.push('/hcp/login'), 2000);
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || 'Something went wrong');
      } else {
        toast.error('Something went wrong');
      }
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#E0E6ED]">
        {/* Left Side */}
        <div className="w-full sm:max-w-2xl mt-15">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">Reset Your Password</h1>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm mb-1 text-gray-600">Email Address</label>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
            </div>

            <div className="relative">
              <label className="block text-sm mb-1 text-gray-600">New Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', { required: 'Password is required' })}
                className="w-full px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 cursor-pointer text-gray-500"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div className="relative mt-4">
              <label className="block text-sm mb-1 text-gray-600">Confirm Password</label>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                {...register('confirmPassword', {
                  required: 'Confirm Password is required',
                  validate: (val) => val === watch('password') || 'Passwords do not match',
                })}
                className="w-full px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-600"
              />
              <div
                className="absolute right-3 top-9 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full sm:w-1/2 bg-[#163D5C] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-3xl border-2 border-blue-800 hover:bg-blue-700 transition whitespace-nowrap"
            >
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
