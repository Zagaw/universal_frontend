import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import NewsCard from "../components/NewsCard";
import { sampleNews } from "../data/sampleNews";

const LatestNewsList = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get("/news")
      .then((res) => {
        setNewsList(res.data);
      })
      .catch(() => {
        console.log("Backend offline → using sample news");
        setNewsList(sampleNews);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9m0 0v12" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Breaking News
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Stay updated with the latest happenings and important announcements
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Empty State */}
        {!loading && newsList.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto border border-blue-100">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9m0 0v12" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No News Available</h3>
              <p className="text-gray-500">Check back later for the latest updates and announcements.</p>
            </div>
          </div>
        )}

        {/* News Grid */}
        {!loading && newsList.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsList.map((news) => (
              <div key={news.id} className="transform hover:scale-105 transition-transform duration-300">
                <NewsCard news={news} />
              </div>
            ))}
          </div>
        )}

        {/* Footer Stats */}
        {!loading && newsList.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md mx-auto border border-blue-100">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-blue-600">{newsList.length}</span> news item{newsList.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LatestNewsList;