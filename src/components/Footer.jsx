import React from "react";
import { IoIosCall, IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaMapLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-50">
      <div className="w-full max-w-screen-xl mx-auto p-6 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h1 className="font-bold text-4xl mb-4">About</h1>
            <p className="text-gray-600 leading-relaxed">
              Rapid Trace Investigations comprises of former state and federal
              law enforcement investigators with over 20 years of experience
              managing complex national and transnational criminal investigations
              and covert operations.
            </p>
          </div>

          {/* Support Section */}
          <div>
            <h1 className="font-bold text-4xl mb-4">Support</h1>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center text-lg">
                <IoIosCall className="mr-2 text-xl" /> +1 (415) 325 9860
              </li>
              <li className="flex items-center text-lg">
                <IoLogoWhatsapp className="mr-2 text-xl" /> +1 (332) 254 7302 ,
                +1 (317) 389 8930
              </li>
              <li className="flex items-center text-lg">
                <MdEmail className="mr-2 text-xl" /> baileynotice1@gmail.com
              </li>
              <li className="flex items-center text-lg">
                <FaMapLocationDot className="mr-2 text-xl" /> 1211 Avenue of the
                Americas, New York, NY, 10036, USA
              </li>
            </ul>
          </div>

          {/* Google Map */}
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d367701.97722624295!2d-73.984009!3d40.75744900000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258ff6790e5a3%3A0x20c3d34ab3f0cf94!2s1211%206th%20Ave%2C%20New%20York%2C%20NY%2010036!5e1!3m2!1sen!2sus!4v1757070213158!5m2!1sen!2sus"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location"
              className="rounded-lg shadow-md"
            ></iframe>
          </div>
        </div>

        {/* Bottom line */}
        <hr className="my-6 border-gray-300" />
        <span className="block text-sm text-gray-500 text-center">
          © 2025 <a href="https://flowbite.com/" className="hover:underline">xyz</a>. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
