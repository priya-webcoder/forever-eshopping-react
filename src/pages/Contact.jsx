import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsletterBox";

const Contact = () => {
  return (
    <div className="w-full">
      {/* Title Section */}
      <div className="text-center my-12">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* Contact Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Contact Image */}
        <div className="flex justify-center">
          <img
            src={assets.contact_img}
            alt="Contact"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </div>

        {/* Contact Details */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Our Store</h2>
            <p className="text-gray-600 mt-2">
              54709 Willms Station <br />
              Suite 350, Washington, USA
            </p>
          </div>

          <div>
            <p className="text-gray-700">
              <span className="font-semibold">Tel:</span> (415) 555-0132 <br />
              <span className="font-semibold">Email:</span> admin@forever.com
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              Careers at Forever
            </h3>
            <p className="text-gray-600 mt-2">
              Learn more about our teams and job openings.
            </p>
            <button className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:scale-105 transition-transform">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="mt-20">
        <NewsLetterBox />
      </div>
    </div>
  );
};

export default Contact;
