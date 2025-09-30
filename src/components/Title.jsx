import React from "react";

const Title = ({ text1, text2, subtitle, centered = true, size = "large" }) => {
  const sizeClasses = {
    small: "text-xl sm:text-2xl",
    medium: "text-2xl sm:text-3xl",
    large: "text-3xl sm:text-4xl lg:text-5xl",
    xlarge: "text-4xl sm:text-5xl lg:text-6xl",
  };

  const containerClasses = centered ? "text-center" : "text-left";

  return (
    <div className={`${containerClasses} mb-8`}>
      {/* Main Title */}
      <div className="relative inline-block">
        <h2
          className={`${sizeClasses[size]} font-bold text-gray-900 leading-tight`}
        >
          <span className="relative">
            {text1}
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-20"></span>
          </span>
          <span className="ml-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {text2}
          </span>
        </h2>

        {/* Decorative Elements */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-60"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-40"></div>
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* Decorative Line */}
      <div className="mt-6 flex justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
          <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"></div>
          <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default Title;
