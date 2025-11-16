"use client";
import { useRouter } from "next/navigation";
import React from "react";

const page = () => {
  const router = useRouter();

  return (
    <>
      <p className="text-center my-4 text-xl ">Click here to go to signup</p>
      <div className="flex items-center justify-center p-6 my-4">
        <button
          className="p-2 bg-gray-200 rounded hover:shadow-sm"
          onClick={() => router.push("/signup")}
        >
          Sign Up
        </button>
      </div>
    </>
  );
};

export default page;
