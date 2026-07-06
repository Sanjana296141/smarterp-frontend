import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { loginUser } from "../../services/auth";

export default function LoginForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
  try {
    setLoading(true);

    const response = await loginUser({
      email: data.email,
      password: data.password,
    });

    console.log("LOGIN RESPONSE:", response);

    toast.success("Login Successful 🎉");

    navigate("/companies");
  } catch (error) {
    console.log(error);

    toast.error(
      error.response?.data?.detail ||
      "Invalid Email or Password"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <Card>
      {/* Logo */}

      <div className="flex justify-center mb-6">
        <div
          className="
          h-16
          w-16
          rounded-2xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          flex
          items-center
          justify-center
          text-2xl
          font-bold
          text-white
          "
        >
          ERP
        </div>
      </div>

      {/* Heading */}

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white">
          Welcome Back
        </h1>

        <p className="mt-3 text-gray-400">
          Login to continue to SmartERP
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
          })}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          error={errors.password?.message}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="text-sm text-blue-400"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
          {...register("password", {
            required: "Password is required",
          })}
        />

        <div className="text-right">
          <button
            type="button"
            className="text-blue-400 hover:text-white text-sm"
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          loading={loading}
        >
          Login
        </Button>
      </form>

      <div className="mt-8 border-t border-white/10 pt-6 text-center">
        <span className="text-gray-400">
          Don't have an account?
        </span>

        <button
          onClick={() => navigate("/register")}
          className="ml-2 font-semibold text-blue-400 hover:text-white"
        >
          Register
        </button>
      </div>
    </Card>
  );
}