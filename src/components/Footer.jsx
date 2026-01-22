import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500">
      <div className="flex flex-wrap justify-between items-start gap-4 pb-6 border-b">

        <div>
          <p className="max-w-80 mt-3">
            PM Blog – Learn, build, and grow with practical blogs and tutorials.
          </p>

          <div className="flex items-center gap-3 mt-6">
            <img src={assets.facebook_logo} alt="facebook" className="h-6 w-6" />
            <img src={assets.twitter_logo} alt="twitter" className="h-6 w-6" />
            <img src={assets.instagram_logo} alt="instagram" className="h-6 w-6" />
            <img src={assets.gmail_logo} alt="gmail" className="h-6 w-6" />
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800 uppercase">
            Quick Links
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>Home</li>
            <li>Create Blogs</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800 uppercase">
            Contact
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>Prasad</li>
            <li>0000000000</li>
            <li>prasadmagdum307@gmail.com</li>
          </ul>
        </div>

      </div>

      <div className="flex justify-center py-5">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
