import React from "react";

const SectionTwo = () => {
  return (
    <div className="px-[90px] mb-[90px] flex gap-5">
      {/* left side */}
      <div className="w-[31%] border-2 border-red1 pb-[30px] rounded-sm">
        {/* red box */}
        <div className="py-3 px-5 bg-red1 h-[70px]">
          <div className="flex bg-red1 justify-between">
            <h1 className="text-white font-medium text-lg">
              Deals of the week
            </h1>
            <div className="flex">
              <img
                src="/src/assets/icon/arrow-prev-svgrepo-com.svg"
                alt=""
                width="30px"
              />
              <img
                src="/src/assets/icon/arrow-prev-svgrepo-com (1).svg"
                alt=""
                width="30px"
              />
            </div>
          </div>
        </div>

        {/* tire place */}
        <div className="group mt-4 flex flex-col items-center">
          <div className="relative">
            <img src="/src/assets/img/2-min-300x300.png" alt="" width="250px" />
            <div className="absolute top-0 left-0 w-[100%] h-full transition ease-in duration-300 group-hover:bg-wsome"></div>
          </div>
          <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
            ghoei terminus RF
          </p>
          <p className="font-medium text-xl">
            <span className="text-gray-300">£590.00</span>{" "}
            <span className="text-red1">£350.00</span>
          </p>
          <div className="flex space-x-2 mb-3">
            <span className="text-gray-700 text-[12px] font-bold">
              already sold:4
            </span>
            <span className="text-gray-700 text-[12px] font-bold">
              Available:36
            </span>
            <p className="bg-red1 text-white w-[70px] h-[70px] rounded-[50%] flex flex-col justify-center items-center">
              {" "}
              <span className="font-bold text-xl">40%</span>
              <span>Offer</span>
            </p>
          </div>

          <div className="bg-gray-200 h-[10px] w-[70%] rounded-2xl"></div>

          <h1 className="mt-3 text-black text-2xl font-bold">
            <span className="text-red1">Hurry up!</span> Offers end in:
          </h1>

          <hr className="my-5 bg-gray-200 w-[80%] h-[1px]" />

          <div className="flex">
            <div className="flex flex-col items-center">
              <p className="w-[50px] h-[50px] rounded-[50%] bg-[#f5f5f5] grid place-items-center text-black">
                0
              </p>
              <p className="uppercase text-[10px] font-medium">days</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="w-[50px] h-[50px] rounded-[50%] bg-[#f5f5f5] grid place-items-center text-black">
                00
              </p>
              <p className="uppercase text-[10px] font-medium">hours</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="w-[50px] h-[50px] rounded-[50%] bg-[#f5f5f5] grid place-items-center text-black">
                00
              </p>
              <p className="uppercase text-[10px] font-medium">minutes</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="w-[50px] h-[50px] rounded-[50%] bg-[#f5f5f5] grid place-items-center text-black">
                00
              </p>
              <p className="uppercase text-[10px] font-medium">seconds</p>
            </div>
          </div>
        </div>
      </div>

      {/* right side */}
      <div className="w-[69%]">
        <div className="flex justify-between pb-2 border-b">
          <h1 className="font-medium text-2xl text-black">
            Daily Deals! Get our best prices.
          </h1>
          <div className="flex">
            <p className="text-gray-400 font-medium text-xl hover:text-red1 something">
              30% Offer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 mt-5 auto-rows-[300px] gap-y-4">
          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img src="/src/assets/img/1-min.png" alt="" width="200px" />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>

          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img src="/src/assets/img/2-min-300x300.png" alt="" width="180px" />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>

          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img src="/src/assets/img/3-min-300x300.png" alt="" width="200px" />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>

          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img
              src="/src/assets/img/4-min-1-300x300.png"
              alt=""
              width="200px"
            />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>

          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img src="/src/assets/img/5-min-300x300.png" alt="" width="200px" />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>

          <div className="flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group">
            <img src="/src/assets/img/6-min-300x300.jpg" alt="" width="200px" />
            <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
              ghoei terminus RF
            </p>
            <p className="font-medium text-xl">
              <span className="text-gray-300">£590.00</span>{" "}
              <span className="text-red1">£350.00</span>
            </p>
            <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome "></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
