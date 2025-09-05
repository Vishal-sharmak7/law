import React, { useState } from "react";
import { FaArrowRightToBracket } from "react-icons/fa6";
import Contact from "./Contact";

const services = [
  "Identity Theft Restoration",
  "Cryptocurrency Scam Recovery",
  "General Online Scam Recovery",
  "Crypto Rug Pull Recovery",
  "Customer Phishing Protection",
  "Drained Crypto Wallet recovery",
  "Hack Recovery Services",
  "Ransomware decryption and recovery", // ✅ fixed spelling
  "Bank Scam Recovery",
  "Unauthorized Transaction Reversal",
  "Investment Fraud Recovery",
  "Phishing Detection & Mitigation",
];

const content = {
  "Identity Theft Restoration": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Identity Theft Restoration Service – Rapid Trace Recovery",
    intro:
      "In today’s increasingly digital world, identity theft has emerged as one of the most pervasive and damaging crimes...",
    subsections: [
      {
        heading: "Understanding Identity Theft",
        body: "Identity theft occurs when someone unlawfully obtains and uses your personal information...",
      },
      {
        heading: "Common Types of Identity Theft",
        body: (
          <ol className="list-decimal ml-6">
            <li>Financial Identity Theft</li>
            <li>Tax Identity Theft</li>
            <li>Medical Identity Theft</li>
            <li>Criminal Identity Theft</li>
          </ol>
        ),
      },
    ],
  },
  "Cryptocurrency Scam Recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Cryptocurrency Scam Recovery – Rapid Trace Recovery",
    intro: "We help trace, investigate, and recover assets lost to crypto-related scams...",
    subsections: [
      {
        heading: "How We Help",
        body: "Our experts specialize in blockchain forensics, transaction tracing, and working with exchanges to freeze and recover assets.",
      },
    ],
  },
  "General Online Scam Recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "General Online Scam Recovery – Rapid Trace Recovery",
    intro: "Fell victim to an online scam? We provide rapid response recovery...",
    subsections: [
      {
        heading: "Examples of Online Scams",
        body: (
          <ul className="list-disc ml-6">
            <li>Fake e-commerce sites</li>
            <li>Romance scams</li>
            <li>Lottery & prize scams</li>
          </ul>
        ),
      },
    ],
  },
  "Crypto Rug Pull Recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Crypto Rug Pull Recovery – Rapid Trace Recovery",
    intro: "When a crypto project vanishes overnight, we help investigate and recover funds...",
    subsections: [],
  },
  "Customer Phishing Protection": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Customer Phishing Protection – Rapid Trace Recovery",
    intro: "We protect your accounts and train your team against phishing threats...",
    subsections: [],
  },
  "Drained Crypto Wallet recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Drained Crypto Wallet Recovery – Rapid Trace Recovery",
    intro: "Lost crypto from a hacked wallet? Our experts can help track and restore it...",
    subsections: [],
  },
  "Hack Recovery Services": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Hack Recovery Services – Rapid Trace Recovery",
    intro: "From compromised accounts to full breaches, we assist in recovery and securing your systems...",
    subsections: [],
  },
  "Ransomware decryption and recovery": { // ✅ matches services array
    image: "YOUR_IMAGE_URL_HERE",
    title: "Ransomware Decryption & Recovery – Rapid Trace Recovery",
    intro: "We help victims of ransomware attacks recover encrypted files and restore access...",
    subsections: [],
  },
  "Bank Scam Recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Bank Scam Recovery – Rapid Trace Recovery",
    intro: "We assist in recovering money lost to fraudulent bank transactions...",
    subsections: [],
  },
  "Unauthorized Transaction Reversal": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Unauthorized Transaction Reversal – Rapid Trace Recovery",
    intro: "We help reverse unauthorized charges and recover stolen funds...",
    subsections: [],
  },
  "Investment Fraud Recovery": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Investment Fraud Recovery – Rapid Trace Recovery",
    intro: "If you fell victim to fake investment schemes, we help trace and recover assets...",
    subsections: [],
  },
  "Phishing Detection & Mitigation": {
    image: "YOUR_IMAGE_URL_HERE",
    title: "Phishing Detection & Mitigation – Rapid Trace Recovery",
    intro: "We detect phishing attempts and secure your systems to prevent future threats...",
    subsections: [],
  },
};

const ServicesPage = () => {
  const [active, setActive] = useState(services[0]);

  return (
    <>
    <div className="flex  min-h-screen mt-20 ">
      {/* Sidebar */}
      <aside className="w-72 min-h-screen pt-12 px-4   ">
        <h2 className="font-bold text-2xl mb-4 ml-2">Services</h2>
        <ul className="space-y-1">
          {services.map((service) => (
            <li key={service}>
              <button
                className={`block text-left w-full px-2 py-1 rounded hover:bg-blue-100
                  ${active === service ? "text-blue-600 font-semibold underline" : "text-gray-800"}
                `}
                onClick={() => setActive(service)}
              >
                {service}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      {/* Main Content */}
      <main className="flex-1  p-12">
        {content[active] && (
          <>
            {/* Main image */}
            {content[active].image && (
              <img
                src={content[active].image}
                alt={active}
                className="w-full h-72 object-cover rounded-lg mb-6"
              />
            )}
            <h3 className="font-bold text-lg mb-2">{content[active].title}</h3>
            <p className="mb-4">{content[active].intro}</p>
            {content[active].subsections &&
              content[active].subsections.map((sect, i) => (
                <div key={i} className="mb-4">
                  <h4 className="font-semibold">{sect.heading}</h4>
                  <div>{sect.body}</div>
                </div>
              ))}
          </>
        )}
      </main>
      
    </div>
    <Contact/>
    </>
  );
};

export default ServicesPage;
