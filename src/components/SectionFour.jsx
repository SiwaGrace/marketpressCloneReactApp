import React from "react";

const SectionFour = () => {
  return (
    <div>
      {/* Top Categories This Week */}
      <div className="px-[90px] mb-10">
        <h1 className="font-bold text-4xl">top categories this week</h1>
        <div className="mt-10 grid grid-cols-4 grid-rows-2 gap-7">
          {[
            {
              image: "1-min.png",
              title: "lotary extension arm",
              category: "accesories hero brakes",
              offer: "6%",
            },
            {
              image: "4-min-1-300x300.png",
              title: "kilt techno 2.0",
              category: "accesories tire drid",
            },
            {
              image: "2-min-300x300.png",
              title: "ghoei terminus RF",
              category: "accesories racing motorcycle",
            },
            {
              image: "3-min-300x300.png",
              title: "kinlock pins CwR",
              category: "accesories hydraulic disks",
            },
            {
              image: "5-min-300x300.png",
              title: "koneal commander",
              category: "accesories xpeed wheel",
            },
          ].map((item, index) => (
            <div
              className={`group border relative p-10 ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              key={index}
            >
              <img
                src={`/src/assets/img/${item.image}`}
                alt={item.title}
                className="group-hover:scale-125 transition ease-in duration-500"
              />
              <div className="absolute top-10 right-10 text-right">
                <p className="text-red1 capitalize">{item.category}</p>
                <h1 className="font-bold text-3xl capitalize hover:text-blue-900">
                  {item.title}
                </h1>
              </div>
              {item.offer && (
                <div className="w-[70px] h-[70px] rounded-[50%] bg-red1 flex flex-col justify-center items-center absolute top-[360px]">
                  <span className="text-white font-bold text-xl">
                    {item.offer}
                  </span>
                  <small className="text-white">offer</small>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recently Added */}
      <div className="w-[80%] mx-auto mb-[50px]">
        <div className="flex justify-between pb-2 border-b">
          <h1 className="font-medium text-2xl text-black captalize">
            recently added
          </h1>
          <div className="flex">
            <p className="text-gray-400 font-medium text-xl hover:text-red1 something">
              30% Offer
            </p>
          </div>
        </div>
        <div className="grid grid-cols-6 mt-5 auto-rows-[260px]">
          {[
            {
              image: "1-min.png",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
            {
              image: "2-min-300x300.png",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
            {
              image: "3-min-300x300.png",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
            {
              image: "4-min-1-300x300.png",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
            {
              image: "5-min-300x300.png",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
            {
              image: "6-min-300x300.jpg",
              title: "ghoei terminus RF",
              price: { old: "£590.00", new: "£350.00" },
            },
          ].map((item, index) => (
            <div
              className="border flex flex-col items-center hover:shadow-md hover:shadow-gray-300 relative group"
              key={index}
            >
              <img
                src={`/src/assets/img/${item.image}`}
                alt={item.title}
                width="200px"
              />
              <p className="pt-0 text-black font-medium hover:text-blue-900 capitalize">
                {item.title}
              </p>
              <p className="font-medium text-xl">
                <span className="text-gray-300">{item.price.old}</span>{" "}
                <span className="text-red1">{item.price.new}</span>
              </p>
              <div className="absolute top-0 left-0 w-full h-full transition ease-in duration-300 group-hover:bg-wsome"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionFour;
