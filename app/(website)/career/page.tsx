import Image from "next/image";
import React from "react";

const Page = () => {
  return (
    <div className="flex h-screen">
      {/* LEFT SIDE — image with black overlay */}
      <div className="relative w-[40%] h-full overflow-hidden">
        {/* Background Image */}
        <Image
          src="/career.jpg"
          alt="Career"
          fill
          className="object-cover " // zoom image without blur
          priority
        />

        {/* Black overlay ON the image */}
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* RIGHT SIDE — pure black */}
      <div className="w-[60%] h-[full] bg-black flex flex-col justify-center">
        {/* Content can go here */}
        <form className="w-11/12 p-5 mt-15 text-white  flex h-[70vh] flex-col gap-4 justify-center items-center">
          <h2 className="text-3xl font-bold ">Career</h2>
          <h3 className="text-lg mb-4">Join Our Bright Minds</h3>
          <div className="grid grid-cols-2 gap-6  w-full">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 placeholder:italic bg-[#1C1E21] rounded-3xl focus:outline-none focus:border-blue-500"
            />
            {/* email */}
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 placeholder:italic bg-[#1C1E21] rounded-3xl focus:outline-none focus:border-blue-500"
            />
            <input
              type="number"
              placeholder="Phone Number"
              className="w-full p-3 placeholder:italic bg-[#1C1E21] rounded-3xl focus:outline-none focus:border-blue-500"
            />
            {/* role select */}
            <select className="w-full p-3 placeholder:italic bg-[#1C1E21] rounded-3xl focus:outline-none focus:border-blue-500">
              <option value="" disabled selected>
                <p className="opacity-45 italic">
                 Role
                </p>
              </option>
              <option value="lawyer">Lawyer</option>
              <option value="paralegal">Paralegal</option>
              <option value="intern">Intern</option>
              <option value="admin">Administrative Staff</option>
            </select>
            {/* upload your cv button  */}
            <button className="w-full p-3 rounded bg-[#1C1E21] focus:outline-none focus:border-blue-500 text-left">
              Upload Your CV
            </button>
            <p className="text-center justify-center my-auto">
              {" "}
              Max file size 10MB{" "}
            </p>
          </div>
          {/* tell us about youself */}
          <textarea
            placeholder="Tell us about yourself"
            className="w-full p-3 placeholder:italic rounded bg-[#1C1E21] border border-gray-700 focus:outline-none focus:border-blue-500 h-32 mt-4"
          ></textarea>
          {/* submit button */}
          <button
            type="submit"
            className="w-fit px-6 py-2 rounded-3xl bg-white hover:bg-blue-700 text-black font-semibold text-sm"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
