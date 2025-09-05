import React from "react";
import Team from "../components/Team";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      {/* Hero Section */}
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
            <h2 className="text-xl font-semibold text-gray-600">Who We Are</h2>
            <h1 className="text-5xl font-bold">
              We Can Track Any{" "}
              <span className="text-blue-500">Fraudulent Case</span>
            </h1>
            <p className="py-6">
              At Rapid Trace Recovery, we operate with a client-first approach,
              ensuring transparency, efficiency, and results. Our process begins
              with a thorough assessment of your case, followed by the
              deployment of advanced digital forensics and investigative
              techniques. We work closely with financial institutions, legal
              authorities, and cyber experts to trace, secure, and recover your
              assets. Our success-based fee structure ensures that our interests
              are aligned with yours, as we only succeed when you do.
            </p>

            <hr />
            <ul className="mt-10 italic list-disc">
              <li>We ensure we deliver with utmost precision.</li>
              <li>We give professional support to our clients.</li>
              <li>We work within given timeframes.</li>
            </ul>
          </div>
        </div>
        <div className="ml-[150px]">
              <button className="px-7 py-2 border-2 border-[#222] rounded-full font-medium text-xl hover:bg-[#eef1fd] transition hover:scale-105">
               <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition ">CONTACT</Link>
              </button>
            </div>
      </div>

      {/* Main Content Sections */}
      <div className="p-5 overflow-hidden bg-gray-50">
        <div className="max-w-5xl mx-auto text-gray-700 leading-relaxed space-y-10">
          {/* Mission */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              Our Mission
            </h2>
            <p>
              Our mission is simple yet profound: to provide{" "}
              <span className="font-semibold">
                unmatched expertise and relentless support
              </span>{" "}
              in recovering assets, securing digital identities, and restoring
              peace of mind for our clients. In an increasingly digital world,
              the threat of cybercrime is ever-present, and we are committed to
              being the{" "}
              <span className="font-semibold">
                shield that protects our clients
              </span>{" "}
              from the financial and emotional toll of online scams and fraud.
            </p>
          </div>

          {/* Who We Are */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              Who We Are
            </h2>
            <div className="space-y-4">
              <p>
                <span className="font-semibold">Rapid Trace Recovery</span> is
                built on a foundation of trust, integrity, and excellence. Our
                team comprises industry veterans with extensive experience in{" "}
                <span className="font-semibold">
                  cyber security, digital forensics, legal investigation, and
                  financial recovery
                </span>
                . We are not only experts in our respective fields but also
                deeply passionate about helping victims of cybercrime regain
                what is rightfully theirs.
              </p>
              <p>
                Our diverse team brings together knowledge from{" "}
                <span className="font-semibold">
                  blockchain technology, legal compliance, cyber security, and
                  financial services
                </span>
                , ensuring that we approach each case with a{" "}
                <span className="font-semibold">
                  comprehensive and multifaceted perspective
                </span>
                .
              </p>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-6">
              Our Services
            </h2>
            <p className="mb-6">
              We offer a wide range of specialized services designed to address
              the unique challenges posed by online fraud and cybercrime. Our
              services include:
            </p>
            <ul className="space-y-6">
              {/* (list items same as your version, kept clean) */}
              <li>
                <span className="font-bold text-gray-500">
                  1. Cryptocurrency Scam Recovery:
                </span>{" "}
                Whether you’ve fallen victim to a phishing scam, Ponzi scheme,
                or fraudulent investment platform, we leverage{" "}
                <span className="font-semibold">
                  advanced blockchain forensics
                </span>{" "}
                and legal strategies to trace and recover your stolen
                cryptocurrency.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  2. Investment Fraud Recovery:
                </span>{" "}
                We help victims of fraudulent schemes regain their lost
                investments through meticulous{" "}
                <span className="font-semibold">financial analysis</span> and
                collaboration with regulatory bodies.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  3. Bank Scam Recovery Service:
                </span>{" "}
                If you’ve experienced unauthorized transactions, account
                takeovers, or other bank-related scams, we work closely with
                financial institutions to reverse fraudulent transactions and
                secure your accounts.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  4. Hacked Account Restoration:
                </span>{" "}
                From email accounts to social media profiles and online banking,
                we restore hacked accounts, secure them against future attacks,
                and recover any lost data or assets.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  5. General Online Scam Recovery:
                </span>{" "}
                Our team specializes in recovering funds and assets from a wide
                range of online scams, including fake ecommerce sites, romance
                scams, and fraudulent job offers.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  6. Phishing Attack Mitigation:
                </span>{" "}
                We provide immediate response services to neutralize active
                phishing threats, recover compromised accounts, and secure your
                data against future attacks.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  7. Ransomware Decryption and Recovery:
                </span>{" "}
                Ransomware can cripple your operations, but our team uses
                cutting-edge decryption tools and techniques to recover your
                data without paying the ransom.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  8. Identity Theft Restoration:
                </span>{" "}
                If your identity has been compromised, we work to secure your
                accounts, remove fraudulent activities, restore your credit, and
                assist in recovering any financial losses.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  9. Unauthorized Transaction Reversal:
                </span>{" "}
                We assist in reversing unauthorized credit card charges, bank
                transfers, ACH transactions, and online payments, working
                closely with financial institutions and legal authorities.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  10. Online Fraud Investigation and Resolution:
                </span>{" "}
                Our investigative services cover a wide range of online fraud,
                from ecommerce scams to social media fraud, helping you recover
                assets and secure your digital presence.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  11. Drained Crypto Wallet Recovery:
                </span>{" "}
                If your cryptocurrency wallet has been drained, we use
                blockchain analysis and collaborate with exchanges to trace and
                recover your stolen funds.
              </li>
              <li>
                <span className="font-bold text-gray-500">
                  12. Crypto Rug Pulls Recovery:
                </span>{" "}
                When a cryptocurrency project collapses and the developers
                disappear with your investment, we help you trace and recover
                your funds using advanced digital forensics.
              </li>
            </ul>
          </div>

          {/* How We Work */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              How We Work
            </h2>
            <div className="space-y-4">
              <p>
                At Rapid Trace Recovery, we operate with a client-first approach
                that emphasizes transparency, efficiency, and results. Our
                process begins with a thorough assessment of your case, during
                which we gather all relevant information and develop a tailored
                strategy for recovery. Our team then deploys advanced digital
                forensics, blockchain analysis, and investigative techniques to
                trace, secure, and recover your assets.
              </p>
              <p>
                We believe in keeping our clients informed at every step of the
                process. Our team maintains open lines of communication,
                providing regular updates and transparent reporting. We
                understand the stress and uncertainty that come with being a
                victim of online fraud, and we are committed to providing not
                just a service, but also support and guidance.
              </p>
              <p>
                Our success-based fee structure ensures that our interests are
                aligned with yours. We charge a nominal upfront fee to cover
                initial costs, but the majority of our compensation comes from a
                success-based commission. This means you only pay when we
                successfully recover your assets.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              Why Choose Us?
            </h2>
            <ul className="space-y-4">
              <li>
                <span className="font-semibold">Expertise:</span> Our team
                consists of industry leaders with extensive experience in cyber
                security, digital forensics, and financial recovery. We bring a
                wealth of knowledge and a proven track record to every case we
                handle.
              </li>
              <li>
                <span className="font-semibold">Cutting-Edge Technology:</span>{" "}
                We use the latest technology and tools to conduct thorough
                investigations and recover stolen assets. From blockchain
                forensics to advanced decryption techniques, we stay at the
                forefront of cyber security innovations.
              </li>
              <li>
                <span className="font-semibold">Global Reach:</span> Cybercrime
                knows no borders, and neither do we. Our global network of
                partners allows us to trace and recover assets across
                international borders, ensuring that no matter where the scam
                originates, we have the resources to respond.
              </li>
              <li>
                <span className="font-semibold">Client-Centered Approach:</span>{" "}
                We understand the emotional and financial toll that online fraud
                can take. That’s why we prioritize our clients’ needs, offering
                compassionate support, clear communication, and a commitment to
                achieving the best possible outcome.
              </li>
              <li>
                <span className="font-semibold">Proven Success:</span> With a
                high success rate and numerous satisfied clients, our reputation
                speaks for itself. We are proud of the results we achieve and
                the lives we help restore.
              </li>
            </ul>
          </div>

          {/* Our Commitment */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              Our Commitment
            </h2>
            <p>
              At Rapid Trace Recovery, we are committed to fighting cybercrime
              and protecting our clients from evolving digital threats. We
              believe everyone deserves to feel safe and secure online. Whether
              you’re an individual, a small business, or a large corporation, we
              are here to help you navigate and recover from even the most
              sophisticated scams.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h2 className="text-3xl font-bold text-gray-500 mb-3">
              Contact Us
            </h2>
            <p>
              If you’ve fallen victim to an online scam or cybercrime, don’t
              hesitate to reach out. The sooner we begin the recovery process,
              the better our chances of success.{" "}
              <span className="font-semibold">Contact us today</span> to learn
              how we can help you reclaim your assets and secure your digital
              future.
            </p>
          </div>
        </div>
        <Team/> 
      </div>
    </>
  );
};

export default About;
