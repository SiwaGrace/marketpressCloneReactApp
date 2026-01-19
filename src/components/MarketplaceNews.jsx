import React from "react";

const MarketplaceNews = () => {
  const newsArticles = [
    {
      imgSrc: "/src/assets/img/news-4.jpg",
      category: "Electronics",
      title: "Seating collection inspiration is not enough for people",
      date: "October 1, 2018",
      comments: 0,
    },
    {
      imgSrc: "/src/assets/img/news-3.jpg",
      category: "Electronics",
      title: "Seating collection inspiration is not enough for people",
      date: "October 1, 2018",
      comments: 0,
    },
    {
      imgSrc: "/src/assets/img/news-2.jpg",
      category: "Electronics",
      title: "Seating collection inspiration is not enough for people",
      date: "October 1, 2018",
      comments: 0,
    },
  ];

  return (
    <div className="w-[80%] mx-auto bg-[#f9f9f9] h-[600px]">
      <div className="mb-5 flex justify-between items-center">
        <h2>Marketplace News</h2>
        <button className="text-red1 py-3 px-6 rounded-[4px] hover:bg-black uppercase font-medium text-[12px]">
          view all articles
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {newsArticles.map((article, index) => (
          <div className="bg-white hover:shadow-lg" key={index}>
            <img src={article.imgSrc} alt={article.title} />
            <p className="text-blue-800 text-xl mt-5">{article.category}</p>
            <h1 className="text-black font-bold text-2xl capitalize my-6 w-[90%] hover:text-red1">
              {article.title}
            </h1>
            <div className="flex space-x-4 mb-[30px]">
              <span className="flex space-x-2">
                <img
                  src="/src/assets/icon/message-square-svgrepo-com.svg"
                  alt="comments"
                  width="30px"
                />
                <span>{article.comments}</span>
              </span>
              <span className="flex space-x-2">
                <img
                  src="/src/assets/icon/clock-svgrepo-com.svg"
                  alt="date"
                  width="30px"
                />
                <span>{article.date}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceNews;
