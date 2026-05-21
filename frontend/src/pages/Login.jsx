import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Sprout, AlertCircle, Loader2 } from 'lucide-react';
import { login } from '../services/authService';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    try {
      // API call to the Spring Boot backend
      const user = await login({ email: data.email, password: data.password });
      
      // Store user info in localStorage for persistence
      localStorage.setItem('user', JSON.stringify(user));
      
      // Simulating a small delay to show off the smooth loading state
      setTimeout(() => {
        setIsLoading(false);
        window.location.href = '/'; // Using window.location to force a navbar refresh
      }, 800);
      
    } catch (error) {
      setIsLoading(false);
      // Display the actual error message from backend if available
      setApiError(error.response?.data?.message || error.message || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-[85vh] flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-12 lg:px-24 py-12 bg-white">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-10 text-center lg:text-left">
            <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
              <Sprout className="h-8 w-8 text-agro-green group-hover:scale-110 transition-transform" />
              <span className="font-extrabold text-2xl text-agro-green tracking-tight">Agro<span className="text-agro-accent">AIS</span></span>
            </Link>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome back</h1>
            <p className="mt-2 text-gray-500">Sign in to access your farm dashboard or buy fresh produce.</p>
          </div>

          {apiError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span className="text-sm font-medium">{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address format"
                  }
                })}
                className={`w-full px-4 py-3.5 bg-gray-50 border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  {...register("password", { 
                    required: "Password is required",
                    minLength: { value: 6, message: "Password must be at least 6 characters" }
                  })}
                  className={`w-full px-4 py-3.5 bg-gray-50 border ${errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all pr-12`}
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-agro-green"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input 
                  id="remember-me" 
                  type="checkbox" 
                  {...register("rememberMe")}
                  className="h-4 w-4 text-agro-green focus:ring-agro-green border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600 cursor-pointer">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-semibold text-agro-green hover:text-agro-dark transition-colors">Forgot your password?</a>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-agro-green hover:bg-agro-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-agro-green transition-all shadow-md shadow-agro-green/30 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-agro-green hover:text-agro-dark transition-colors">
              Register here
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image Overlay */}
      <div className="hidden lg:block w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=1600" 
          alt="Agriculture Field" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-agro-dark/90 via-agro-dark/30 to-transparent flex flex-col justify-end p-16">
          <h2 className="text-4xl font-extrabold text-white mb-4">Empowering Local Agriculture</h2>
          <p className="text-gray-200 text-lg max-w-md leading-relaxed">
            Connect directly with farmers to get the freshest produce while supporting sustainable farming practices.
          </p>
        </div>
      </div>
    </div>
  );
}
