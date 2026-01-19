import React from "react";

const Sponsors = () => {
  const sponsors = [
    "/src/assets/img/sponsors_1.png",
    "/src/assets/img/sponsors_2.png",
    "/src/assets/img/sponsors_3.png",
    "/src/assets/img/sponsors_4.png",
    "/src/assets/img/sponsors_5.png",
  ];

  return (
    <div className="my-[100px] w-[80%] mx-auto grid grid-cols-5">
      {sponsors.map((sponsor, index) => (
        <div className="relative group" key={index}>
          <a href="#">
            <img src={sponsor} alt={`Sponsor ${index + 1}`} />
          </a>
          <div className="absolute top-0 left-0 w-full h-full bg-wsome group-hover:bg-transparent"></div>
        </div>
      ))}
    </div>
  );
};

export default Sponsors;
