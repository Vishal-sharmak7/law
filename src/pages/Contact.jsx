import React from "react";

const Contact = () => {
  return (
    <>
      <section className="text-center p-10 mt-20 bg-gray-50">
        <p>CONTACT US</p>
        <h2 className="text-[4rem] font-bold tracking-wider">Contact Us</h2>
        <p className="services-description max-w-2xl mx-auto my-5 text-base text-[#333]">
          Rapid Trace Recovery is an American-based cyber security firm
          specializing in recovering digital assets lost to scams, With over 20
          years of expertise, we offer transparent, no-upfront-fee services,
          covering fake crypto investment scam, wire fraud, and all types of
          online fraud.
        </p>
      </section>

 
    <div className="min-h-screen flex items-center justify-center bg-gray-50 ">
      <form className="bg-white shadow-lg rounded-lg p-8 w-full max-w-3xl">
        <div className="grid gap-6 mb-6 md:grid-cols-2">
          {/* First Name */}
          <div>
            <label
              htmlFor="first_name"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              First name
            </label>
            <input
              type="text"
              id="first_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-12 w-full p-2.5"
              placeholder="Enter Your First Name"
              required
            />
          </div>

          {/* Last Name */}
          <div>
            <label
              htmlFor="last_name"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Last name
            </label>
            <input
              type="text"
              id="last_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-12 w-full p-2.5"
              placeholder="Enter your Last Name"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Phone Number (WhatsApp number)
            </label>
            <input
              type="number"
              id="phone"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-12 w-full p-2.5"
              placeholder="Phone Number"
              required
            />
            <p className="font-light text-[15px] italic">Your phone number must be registered on WhatsApp for easy communication.</p>
          </div>

          {/* Platform */}
          <div>
            <label
              htmlFor="platform"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              The name of the platform involved in the scam
            </label>
            <input
              type="text"
              id="platform"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-12 w-full p-2.5"
              placeholder="xxxxxxxxx"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label
              htmlFor="amount"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Amount of money defrauded
            </label>
            <input
              type="text"
              id="amount"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-12 w-full p-2.5"
              placeholder="Amount"
              required
            />
          </div>

          {/* Experience */}
          <div className="md:col-span-2">
            <label
              htmlFor="message"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              The experience of being scammed
            </label>
            <textarea
              id="message"
              rows="4"
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Write your thoughts here..."
            ></textarea>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none 
                       focus:ring-blue-300 font-medium rounded-lg text-sm px-6 py-3 text-center"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
    </>
  );
};

export default Contact;
