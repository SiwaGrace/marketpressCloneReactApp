import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="w-[80%] h-[370px] mx-auto flex gap-5 relative">
        {/* flex 1 */}
        <div className="w-[25%]">
          <div>
            <a href="">
              <img
                src="src/assets/img/part_footer-logo.png"
                alt="Logo"
                width="150px"
              />
            </a>
          </div>
          <div className="mt-[50px] mb-5">
            <p className="text-gray-400 capitalize text-xl">
              Got Question? Call us 24/7
            </p>
            <h1 className="text-xl text-black">[80] 1017 197</h1>
            <h3 className="font-bold text-gray-600 capitalize">
              17 princess road, london, greater london NW1 8JR, UK
            </h3>
          </div>
          <div className="text-center p-4 rounded-md bg-red1 text-white hover:bg-black transition ease-in w-[60%] flex space-x-1">
            <img
              src="src/assets/icon/location-pin-alt-1-svgrepo-com.svg"
              alt="Location"
              width="20px"
            />
            <span className="capitalize">view on map</span>
          </div>
        </div>

        {/* flex 2 */}
        <div className="w-[35%] pl-7">
          <p className="text-gray-400 capitalize text-xl">we using</p>
          <h1 className="text-xl text-black">safe payments</h1>
          <h4 className="text-black text-xl mt-10">Secured by:</h4>
        </div>

        {/* flex 3 */}
        <div className="w-[20%]">
          <h1 className="text-xl text-black capitalize font-medium">
            our stores
          </h1>
          <ul>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                new york
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                london SF
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                cockfosters BP
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                los angeles
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                chicago
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                las vegas
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                albato
              </a>
            </li>
          </ul>
        </div>

        {/* flex 4 */}
        <div className="w-[20%]">
          <h1 className="text-xl text-black capitalize font-medium">
            quick links
          </h1>
          <ul>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                support center
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                term & conditions
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                shipping
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                privacy policy
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                help
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                products return
              </a>
            </li>
            <li className="mt-5 text-gray-400 capitalize text-sm">
              <a href="" className="hover:text-blue-800">
                FAQS
              </a>
            </li>
          </ul>
        </div>

        {/* Back to Top Button */}
        <div className="text-center p-3 rounded-md bg-red1 text-white hover:bg-black transition ease-in w-[150px] text-lg absolute right-[-50px] top-[50%] -rotate-90">
          <a
            href="#top"
            className="hover:text-white flex space-x-1 justify-center"
          >
            <span className="capitalize">back top</span>
            <img
              src="src/assets/icon/arrow-right-svgrepo-com.svg"
              alt="Arrow"
              width="20px"
            />
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-200 h-[100px] flex items-center pl-[100px]">
        <p className="capitalize text-gray-500">
          copyright by xpeedstudio - 2018
        </p>
      </div>
    </footer>
  );
};

export default Footer;
