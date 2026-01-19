import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="bg-maindiv grid grid-cols-2 px-[50px] items-center h-[600px] ani-boxes">
        <div>
          <h1 className="font-extrabold text-6xl uppercase italic mb-10">
            get all <span className="text-red1">original auto</span> parts
          </h1>
          <p className="font-bold text-xl mb-10 text-gray1">
            we have all your auto part needs! are you looking for the best
            performance car parts and car parts and car accessories
          </p>
          <button className="mt-1 bg-red1 text-white py-3 px-7 rounded-sm hover:bg-white hover:text-black">
            view collection
          </button>
        </div>

        <div>
          <img
            src="/src/assets/img/banner_img1-min-1.png"
            alt=""
            width="480px"
          />
        </div>
      </div>

      <div className="my-[90px] px-[90px] grid grid-cols-3 gap-6 auto-rows-[280px]">
        <div className="bg-cover bg-no-repeat bg-[url('/src/assets/img/1.jpg')] p-7 rounded-md bg-right">
          <div className="py-7">
            <p className="text-2xl text-gray1 capitalize">Get 50% off</p>
            <h1 className="font-bold text-2xl my-4 capitalize text-black">
              every hydrolic break item
            </h1>
            <button className="mt-1 bg-red1 text-white py-3 px-6 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
              go shop
            </button>
          </div>
        </div>

        <div className="bg-cover bg-no-repeat bg-[url('/src/assets/img/2.jpg')] p-7 rounded-md bg-right">
          <div className="py-7 text-white">
            <p className="text-2xl capitalize">feel better</p>
            <div className="my-4">
              <h1 className="font-bold text-2xl capitalize">drive easy</h1>
              <h1 className="font-medium text-2xl">From $50</h1>
            </div>
            <button className="mt-1 bg-red-800 text-white py-3 px-6 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
              go shop
            </button>
          </div>
        </div>

        <div className="bg-cover bg-no-repeat bg-[url('/src/assets/img/3.jpg')] p-7 rounded-md bg-right">
          <div className="py-7 text-white">
            <p className="text-2xl capitalize text-red1">get 50% off</p>
            <div className="my-4">
              <h1 className="font-bold text-2xl capitalize">every</h1>
              <h1 className="font-bold text-2xl capitalize">hydrolic</h1>
              <h1 className="font-bold text-2xl capitalize">break item</h1>
            </div>
            <button className="mt-1 bg-red1 text-white py-3 px-6 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
              go shop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
