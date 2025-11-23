import React from "react";

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-gradient-to-br from-white to-blue-50 shadow-lg hover:shadow-xl transition-all duration-300 p-6 rounded-2xl border border-blue-100 hover:border-blue-200 group cursor-pointer transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
          {blog.title}
        </h2>
        <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
          <svg className="w-5 h-5 text-blue-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9m0 0v12" />
          </svg>
        </div>
      </div>
      
      <p className="text-gray-600 leading-relaxed line-clamp-3">
        {blog.content}
      </p>
      
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium">
            {blog.author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-gray-700">{blog.author}</span>
        </div>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>
    </div>
  );
};

export default BlogCard;