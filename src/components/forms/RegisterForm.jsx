import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";

import { registerUser } from "../../services/auth";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Register API
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      await registerUser({
        full_name: data.fullName,
        email: data.email,
        password: data.password,
        role: data.role,
      });

      toast.success("Account Created Successfully 🎉");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      const message =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Registration Failed";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      {/* Logo */}

      <div className="flex justify-center mb-8">
        <div
          className="
          h-20
          w-20
          rounded-3xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          flex
          items-center
          justify-center
          text-white
          text-3xl
          font-bold
          "
        >
          ERP
        </div>
      </div>

      {/* Heading */}

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white">
          Create Account
        </h1>

        <p className="mt-3 text-gray-400">
          Start managing your business with SmartERP
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        {/* Full Name */}

        <Input
          label="Full Name"
          placeholder="Enter your full name"
          error={errors.fullName?.message}
          {...register("fullName", {
            required: "Full Name is required",
          })}
        />

        {/* Email */}

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
          })}
        />

        {/* Password */}

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Create Password"
          error={errors.password?.message}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="text-blue-400 text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          })}
        />

        {/* Role */}

        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Role
          </label>

          <select
            {...register("role")}
            className="
            w-full
            rounded-xl
            bg-[#0F172A]
            border
            border-[#2F3B57]
            px-5
            py-4
            text-white
            outline-none
            focus:border-blue-500
            "
          >
            <option value="Viewer">Viewer</option>
            <option value="Manager">Manager</option>
            <option value="Accountant">Accountant</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        {/* Submit */}

        <Button
          type="submit"
          loading={loading}
        >
          Create Account
        </Button>
      </form>

      {/* Footer */}

      <div className="mt-8 border-t border-white/10 pt-6 text-center">
        <span className="text-gray-400">
          Already have an account?
        </span>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="ml-2 text-blue-400 hover:text-white"
        >
          Login
        </button>
      </div>
    </Card>
  );
}