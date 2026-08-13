import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_API_END_POINT } from "../../utils/constant";
import { Eye, EyeOff, Activity, Loader2 } from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+\d][\d\s-]{7,19}$/;

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setServerError("");
  };

  const validateForm = () => {
    const nextErrors = {};
    const fullname = input.fullname.trim();
    const email = input.email.trim();
    const phoneNumber = input.phoneNumber.trim();

    if (!fullname) {
      nextErrors.fullname = "Full name is required";
    }

    if (!email) {
      nextErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!phoneNumber) {
      nextErrors.phoneNumber = "Phone number is required";
    } else if (!phoneRegex.test(phoneNumber)) {
      nextErrors.phoneNumber = "Enter a valid phone number";
    }

    if (!input.password) {
      nextErrors.password = "Password is required";
    } else if (input.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters";
    }

    if (!input.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password";
    } else if (input.password !== input.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (loading || !validateForm()) {
      return;
    }

    setLoading(true);
    setServerError("");

    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/register`,
        {
          fullname: input.fullname.trim(),
          email: input.email.trim().toLowerCase(),
          phoneNumber: input.phoneNumber.trim(),
          password: input.password,
          confirmPassword: input.confirmPassword,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Registered successfully");
        navigate("/login");
      }
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong";
      setServerError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-100 via-white to-teal-100 px-4 flex-1 pt-16 md:pt-20">
      <div className="absolute w-96 h-96 bg-blue-300/30 rounded-full blur-3xl top-[-100px] left-[-100px] animate-blob"></div>
      <div className="absolute w-96 h-96 bg-teal-300/30 rounded-full blur-3xl bottom-[-100px] right-[-100px] animate-blob animation-delay-2000"></div>
      <div className="absolute w-80 h-80 border-4 border-blue-300/20 rounded-full animate-ping"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] [background-size:30px_30px] animate-gridMove"></div>

      <div className="relative z-10 w-full max-w-lg backdrop-blur-xl bg-white/80 border border-white/40 shadow-2xl rounded-3xl p-8 hover:scale-[1.01] transition-all duration-300">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-gradient-to-br from-[#10B5BF] to-[#10B784] rounded-full shadow-lg animate-bounce">
              <Activity className="text-white w-6 h-6" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Join CKD Care AI and track your kidney health
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-5">
          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <div>
            <Label>Full Name</Label>
            <Input
              name="fullname"
              placeholder="Durga Santhosh"
              value={input.fullname}
              onChange={changeEventHandler}
              aria-invalid={Boolean(errors.fullname)}
            />
            {errors.fullname && (
              <p className="mt-1 text-xs text-red-600">{errors.fullname}</p>
            )}
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={input.email}
              onChange={changeEventHandler}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <Label>Phone Number</Label>
            <Input
              name="phoneNumber"
              placeholder="9876543210"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              aria-invalid={Boolean(errors.phoneNumber)}
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="relative">
            <Label>Password</Label>
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create password"
              value={input.password}
              onChange={changeEventHandler}
              className="pr-10"
              aria-invalid={Boolean(errors.password)}
            />
            <button
              type="button"
              className="absolute right-3 top-[24px] cursor-pointer text-gray-500 hover:text-blue-500"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password}</p>
            )}
          </div>

          <div className="relative">
            <Label>Confirm Password</Label>
            <Input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              value={input.confirmPassword}
              onChange={changeEventHandler}
              className="pr-10"
              aria-invalid={Boolean(errors.confirmPassword)}
            />
            <button
              type="button"
              className="absolute right-3 top-[24px] cursor-pointer text-gray-500 hover:text-blue-500"
              onClick={() => setShowConfirm(!showConfirm)}
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full hover:scale-105 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
            variant="hero"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>
        </form>

        <p className="text-center text-sm mt-6 text-gray-500">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-2 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
