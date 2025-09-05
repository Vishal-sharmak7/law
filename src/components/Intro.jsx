import React from 'react'
import { Link } from 'react-router-dom'

const Intro = () => {
  return (
    <>
     <div className="hero bg-base-200 min-h-screen p-20 mt-10 bg-gray-50">
            <h2 className="text-4xl ml-[160px]">Introduction Video</h2>
            <div className="hero-content flex flex-col md:flex-row items-center justify-center gap-10 text-center md:text-left">
              {/* Vimeo Video */}
              <div
                style={{
                  padding: "20% 0 0 0",
                  position: "relative",
                  width: "100%",
                  maxWidth: "600px",
                }}
              >
                <iframe
                  src="https://player.vimeo.com/video/996805149?badge=0&autopause=0&player_id=0&app_id=58479"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  title="EMILY THOMPSON"
                ></iframe>
              </div>

              {/* Text Content */}
              <div className="max-w-lg">
                <h2>Who We Are</h2>
                <h1 className="text-5xl font-bold">
                  We Can Track Any{" "}
                  <span className="text-blue-500">Fraudulent Case</span>
                </h1>
                <p className="py-6">
                  At Rapid Trace Recovery, we operate with a client-first
                  approach, ensuring transparency, efficiency, and results. Our
                  process begins with a thorough assessment of your case,
                  followed by the deployment of advanced digital forensics and
                  investigative techniques. We work closely with financial
                  institutions, legal authorities, and cyber experts to trace,
                  secure, and recover your assets. Our success-based fee
                  structure ensures that our interests are aligned with yours,
                  as we only succeed when you do.
                </p>

                <hr />
                <ul className="mt-10 italic list-disc">
                  <li>We ensure we deliver with outmost precisions.</li>
                  <li>We give professional support to our clients.</li>
                  <li>We work with given time.</li>
                </ul>
              </div>
            </div>
            <div className="ml-[150px]">
              <button className="px-7 py-2 border-2 border-[#222] rounded-full font-medium text-xl hover:bg-[#eef1fd] transition hover:scale-105">
               <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition ">CONTACT</Link>
              </button>
            </div>
          </div>
    </>
  )
}

export default Intro