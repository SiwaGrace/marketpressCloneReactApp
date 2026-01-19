import React from "react";

const Newsletter = () => {
  return (
    <div className="mb-[90px] bg-red1 h-[250px] flex justify-center items-center">
      <div className="ml-[40px] w-[80%] grid grid-cols-2">
        <div className="text-white">
          <h1 className="font-medium text-2xl capitalize mb-2">
            newsletter & get updates
          </h1>
          <p>Sign up for our newsletter to get up-to-date from us</p>
        </div>
        <div>
          <div className="h-[80%]">
            <input
              type="email"
              placeholder="enter your mail here"
              className="placeholder:capitalize outline-none h-full w-[80%] pl-8 rounded-tl-full rounded-bl-full placeholder:text-sm placeholder:text-gray-500"
            />
            <button className="w-[20%] uppercase bg-[#333e48] text-white h-full px-5 float-right rounded-tr-full rounded-br-full">
              submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
