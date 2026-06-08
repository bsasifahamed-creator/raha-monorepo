"use client";
import React from "react";
import ImageWithFallback from "../image/ImageWithFallback";
import { logoutUser } from "@/methods/auth/logout_user";
import { useRouter } from "next/navigation";

const User = () => {
  const router = useRouter();
  return (
    <div className="flex items-center gap-2">
      <ImageWithFallback
        src=""
        isUserFallback
        height={42}
        width={42}
        className="object-cover rounded-[28px]"
      />
      <div className="flex flex-col items-start">
        <div className="text-sm font-semibold text-primary_text ">Admin</div>
        <button
          onClick={async () => {
            logoutUser(false).then(() => router.push("/login"));
          }}
          className="text-xs hover:underline text-[#EF1C1C] cursor-pointer "
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default User;
