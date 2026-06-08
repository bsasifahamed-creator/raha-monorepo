import LoginForm from "@/components/pages/login/LoginForm";
import React from "react";

const Login = () => {
  return (
    <div className="h-screen w-full p-2 ">
      <div className="w-full h-full login-background rounded-[18px] flex justify-center items-center p-4">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
