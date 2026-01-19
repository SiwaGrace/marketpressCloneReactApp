const Header = () => {
  return (
    <header>
      <div className="w-[80%] mx-auto">
        <div className="flex py-3">
          <div className="px-3 flex items-center space-x-4 border-r border-gray-300">
            <img
              src="src/assets/icon/van-svgrepo-com.svg"
              alt=""
              width="20px"
            />
            <p className="capitalize text-sm">free delivery</p>
          </div>

          <div className="px-3 flex items-center space-x-4 border-r border-gray-400">
            <img
              src="src/assets/icon/earth-north-o-svgrepo-com.svg"
              alt=""
              width="15px"
            />
            <p className="capitalize text-sm">free delivery</p>
          </div>

          <div className="px-3 flex items-center space-x-4">
            <p className="capitalize text-sm">follow us</p>
            <img
              src="src/assets/icon/facebook-176-svgrepo-com.svg"
              alt=""
              width="15px"
            />
            <img
              src="src/assets/icon/twitter-154-svgrepo-com.svg"
              alt=""
              width="15px"
            />
            <img
              src="src/assets/icon/instagram-svgrepo-com.svg"
              alt=""
              width="15px"
            />
            <img
              src="src/assets/icon/pinterest-svgrepo-com.svg"
              alt=""
              width="15px"
            />
          </div>
        </div>
      </div>

      <nav
        className="bg-nav flex justify-between items-center py-[25px] px-[90px]"
        id="top"
      >
        <div className="pl-5">
          <a href="">
            <img src="src/assets/img/home_logo.png" alt="" width="190px" />
          </a>
        </div>
        <div className="pl-6 flex items-center bg-white rounded-md">
          <input
            type="text"
            placeholder="find your product"
            className="px-[90px] outline-none"
          />
          <p className="flex items-center space-x-7 mr-2">
            <span>All Categories</span>
            <img
              src="src/assets/icon/arrow-down-svgrepo-com.svg"
              alt=""
              width="20px"
            />
          </p>
          <button className="bg-red1 hover:bg-[#65a30d] p-4 rounded-r-md">
            <img
              src="src/assets/icon/search-svgrepo-com.svg"
              alt=""
              width="20px"
            />
          </button>
        </div>
        <div className="flex space-x-2">
          <div className="relative flex">
            <span>
              <img
                src="src/assets/icon/love-shapes-svgrepo-com.svg"
                alt=""
                width="40px"
              />
            </span>
            <span className="absolute top-[-10px] right-[-10px] bg-white w-[25px] rounded-[50%] text-center">
              0
            </span>
          </div>
          <div className="relative flex">
            <span>
              <img
                src="src/assets/icon/shopping-bag-svgrepo-com.svg"
                alt=""
                width="45px"
              />
            </span>
            <span className="absolute top-[-5px] right-[-5px] bg-red1 w-[25px] text-white rounded-[50%] text-center border-2">
              0
            </span>
          </div>
        </div>
      </nav>

      <div className="px-[100px] justify-between flex py-4 text-black bg-white shadow-lg mb-2">
        <p className="flex items-center space-x-7 mr-2 bg-[#eaeaea] px-7 rounded-md">
          <img
            src="src/assets/icon/menudot-svgrepo-com.svg"
            alt=""
            width="20px"
          />
          <span className="font-medium">All Categories</span>
          <img
            src="src/assets/icon/arrow-down-svgrepo-com.svg"
            alt=""
            width="40px"
          />
        </p>

        <div className="flex space-x-7">
          <div className="relative flex">
            <p className="flex items-center space-x-2 mr-2">
              <span className="font-medium">Home</span>
              <img
                src="src/assets/icon/arrow-down-svgrepo-com.svg"
                alt=""
                width="20px"
              />
            </p>
          </div>

          <div className="group relative flex justify-center">
            <div className="relative flex">
              <p className="flex items-center space-x-2 mr-2">
                <span className="font-medium">pages</span>
                <img
                  src="src/assets/icon/arrow-down-svgrepo-com.svg"
                  alt=""
                  width="20px"
                />
              </p>
            </div>
            <ol className="group-hover:visible invisible absolute left-[-50px] bottom-[-90px] bg-white w-[200px] shadow">
              <li className="border-b py-3">
                <a href="aboutus.html" className="hover:text-blue-400">
                  about Us
                </a>
              </li>
              <li className="py-3">
                <a href="contactUs.html" className="hover:text-blue-400">
                  Contact
                </a>
              </li>
            </ol>
          </div>

          <div className="relative flex">
            <p className="flex items-center space-x-2 mr-2">
              <span className="font-medium">Shop</span>
              <img
                src="src/assets/icon/arrow-down-svgrepo-com.svg"
                alt=""
                width="20px"
              />
            </p>
            <span className="hey absolute top-[-10px] left-[10px] bg-red1 text-white font-bold text-[11px] px-3 py-1">
              NEW
            </span>
          </div>

          <div className="relative flex">
            <p className="flex items-center space-x-2 mr-2">
              <span className="font-medium">Blog</span>
              <img
                src="src/assets/icon/arrow-down-svgrepo-com.svg"
                alt=""
                width="20px"
              />
            </p>
          </div>

          <div className="relative flex">
            <p className="flex items-center space-x-2 mr-2">
              <span className="font-medium">Gallery</span>
              <img
                src="src/assets/icon/arrow-down-svgrepo-com.svg"
                alt=""
                width="20px"
              />
            </p>
            <span className="hey absolute top-[-10px] left-[10px] bg-red1 text-white font-bold text-[11px] px-3 py-1">
              HOT
            </span>
          </div>

          <button className="mt-1 bg-red1 text-white py-2 px-16 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
            <h1 className="font-medium text-lg">black friday</h1>
            <p>get 45% off</p>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
