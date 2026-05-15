import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Sprout, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { register as registerUser } from '../services/authService';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { role: 'BUYER' }
  });

  const password = watch("password", "");

  // Password strength calculator
  const getPasswordStrength = () => {
    let score = 0;
    if (!password) return { score: 0, text: '', color: 'bg-gray-200' };
    if (password.length > 5) score += 1;
    if (password.length > 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) return { score, text: 'Weak', color: 'bg-red-500' };
    if (score <= 4) return { score, text: 'Good', color: 'bg-yellow-500' };
    return { score, text: 'Strong', color: 'bg-green-500' };
  };

  const strength = getPasswordStrength();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    try {
      const userData = {
        name: data.fullName,
        email: data.email,
        phoneNumber: data.phone,
        password: data.password,
        role: data.role
      };
      
      // Make the actual API call to Spring Boot backend
      await registerUser(userData);
      
      setIsSuccess(true);
      
      // Wait to show the beautiful success message before redirecting
      setTimeout(() => {
        setIsLoading(false);
        navigate('/login');
      }, 2000);
      
    } catch (error) {
      setIsLoading(false);
      setApiError(error.response?.data?.message || error.message || 'Registration failed. Please try again.');
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-agro-green" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Account Created!</h2>
          <p className="text-gray-500 mb-8 text-lg">Welcome to AgroAIS. Your registration was completely successful.</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin text-agro-green" />
            Redirecting to login...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex">
      {/* Left Side - Image Overlay */}
      <div className="hidden lg:block w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1600" 
          alt="Agriculture Field" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-agro-dark/90 via-agro-dark/30 to-transparent flex flex-col justify-end p-16">
          <h2 className="text-4xl font-extrabold text-white mb-4">Join the AgroAIS Community</h2>
          <p className="text-gray-200 text-lg max-w-md leading-relaxed">
            Whether you're a farmer looking to expand your reach, or a buyer seeking the freshest produce, you belong here.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col px-4 sm:px-12 lg:px-16 py-8 bg-white overflow-y-auto max-h-[85vh]">
        <div className="w-full max-w-md mx-auto py-4">
          <div className="mb-8 text-center lg:text-left">
            <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
              <Sprout className="h-8 w-8 text-agro-green group-hover:scale-110 transition-transform" />
              <span className="font-extrabold text-2xl text-agro-green tracking-tight">Agro<span className="text-agro-accent">AIS</span></span>
            </Link>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create an account</h1>
            <p className="mt-2 text-gray-500">Sign up to start buying or selling fresh produce.</p>
          </div>

          {apiError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span className="text-sm font-medium">{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pb-8">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">I want to register as a:</label>
              <div className="grid grid-cols-2 gap-4">
                <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${watch('role') === 'BUYER' ? 'border-agro-green bg-green-50 text-agro-green' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  <input type="radio" value="BUYER" {...register("role")} className="sr-only" />
                  <span className="font-bold">Buyer</span>
                  <span className="text-xs text-center opacity-80">I want to buy fresh produce</span>
                </label>
                <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${watch('role') === 'FARMER' ? 'border-agro-green bg-green-50 text-agro-green' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  <input type="radio" value="FARMER" {...register("role")} className="sr-only" />
                  <span className="font-bold">Farmer</span>
                  <span className="text-xs text-center opacity-80">I want to sell my products</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                {...register("fullName", { required: "Full name is required" })}
                className={`w-full px-4 py-3 bg-gray-50 border ${errors.fullName ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all`}
                placeholder="John Doe"
              />
              {errors.fullName && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.fullName.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  {...register("email", { 
                    required: "Email is required",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" }
                  })}
                  className={`w-full px-4 py-3 bg-gray-50 border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  {...register("phone", { required: "Phone is required" })}
                  className={`w-full px-4 py-3 bg-gray-50 border ${errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all`}
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phone && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  {...register("password", { 
                    required: "Password is required",
                    minLength: { value: 6, message: "Must be at least 6 characters" }
                  })}
                  className={`w-full px-4 py-3 bg-gray-50 border ${errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all pr-12`}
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
              
              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <div className="mt-2.5">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs text-gray-500">Password strength</span>
                    <span className={`text-xs font-bold ${strength.color.replace('bg-', 'text-')}`}>{strength.text}</span>
                  </div>
                  <div className="flex gap-1 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-300 ${strength.score >= 1 ? strength.color : 'bg-transparent'} ${strength.score >= 1 ? 'w-1/4' : 'w-0'}`}></div>
                    <div className={`h-full transition-all duration-300 ${strength.score >= 3 ? strength.color : 'bg-transparent'} ${strength.score >= 3 ? 'w-1/4' : 'w-0'}`}></div>
                    <div className={`h-full transition-all duration-300 ${strength.score >= 4 ? strength.color : 'bg-transparent'} ${strength.score >= 4 ? 'w-1/4' : 'w-0'}`}></div>
                    <div className={`h-full transition-all duration-300 ${strength.score >= 5 ? strength.color : 'bg-transparent'} ${strength.score >= 5 ? 'w-1/4' : 'w-0'}`}></div>
                  </div>
                </div>
              )}
              {errors.password && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <div className="relative">
                <input 
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", { 
                    required: "Please confirm your password",
                    validate: value => value === password || "Passwords do not match"
                  })}
                  className={`w-full px-4 py-3 bg-gray-50 border ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-agro-green'} rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:bg-white transition-all pr-12`}
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-agro-green"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.confirmPassword.message}</p>}
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-agro-green hover:bg-agro-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-agro-green transition-all shadow-md shadow-agro-green/30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500 border-t border-gray-100 pt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-agro-green hover:text-agro-dark transition-colors">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
