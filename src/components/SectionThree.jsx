import React from "react";

const SectionThree = () => {
  return (
    <div>
      {/* First Grid Section */}
      <div className="px-[90px] grid grid-cols-5">
        {[
          {
            icon: "car-svgrepo-com.svg",
            title: "free delivery",
            price: "from $78",
          },
          {
            icon: "group-team-svgrepo-com.svg",
            title: "free delivery",
            price: "from $78",
          },
          {
            icon: "curved-arrow-svgrepo-com.svg",
            title: "free delivery",
            price: "from $78",
          },
          {
            icon: "rich-currency-svgrepo-com.svg",
            title: "free delivery",
            price: "from $78",
          },
          {
            icon: "headset-svgrepo-com.svg",
            title: "free delivery",
            price: "from $78",
          },
        ].map((item, index) => (
          <div className="flex space-x-2 border p-6" key={index}>
            <div>
              <img
                src={`/src/assets/icon/${item.icon}`}
                alt={item.title}
                width="40px"
              />
            </div>
            <div>
              <h1 className="font-bold capitalize">{item.title}</h1>
              <p className="font-medium text-gray-700">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hydraulic Section */}
      <div className="mx-[93px] my-[80px] bg-gradient-to-r from-[#d72867] to-[#f7f0d6] grid grid-cols-2 px-[90px] h-[350px]">
        <div>
          <img
            src="/src/assets/img/3-min.png"
            alt="hydraulic dicks"
            width="400px"
            className="mt-[-45px]"
          />
        </div>
        <div className="p-[40px]">
          <p className="text-xl text-red1">get 50% off</p>
          <h1 className="font-bold text-5xl text-black">hydraulic dicks</h1>
          <button className="mt-[50px] bg-red1 text-white py-3 px-6 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
            go shop
          </button>
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
