import React from "react";

const icons = {
  logo: "/Logo.png",
  phone: "/Frame 1597881740.png",
  email: "/Frame 1597881740 (1).png",
  facebook: "/ob 1.png",
  google: "/Container.png",
  apple: "/Text input.png",
  instagram: "/Text input (1).png",
};

export default function Footer() {
  return (
    <footer className="bg-[#f6f4ff] pt-20 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <img
              src={icons.facebook}
              alt="Opinion Bureau"
              className="h-10 mb-4"
            />

            <h4 className="text-[16px] font-semibold mb-3">
              Opine & Shine
            </h4>

            <p className="text-sm font-normal text-[#181818] leading-relaxed mb-4">
              Let your opinion matter <br />
              Let your opinion make the difference
            </p>

            <div className="flex items-center gap-4 mt-4">
              <img src={icons.google} alt="Google" className="h-6 cursor-pointer" />
              <img src={icons.apple} alt="Apple" className="h-6 cursor-pointer" />
              <img src={icons.logo} alt="Logo" className="h-6 cursor-pointer" />
              <img
                src={icons.instagram}
                alt="Instagram"
                className="h-6 cursor-pointer"
              />
            </div>
          </div>

          {/* COMMUNITY */}
          <div>
            <h4 className="text-[16px] font-semibold mb-4">
              Community Engagement
            </h4>

            <ul className="space-y-3 text-sm font-medium text-[#181818]">
              <li>Survey</li>
              <li>Poll</li>
              <li>Poll Summary</li>
              <li>Rewards</li>
              <li>Referrals</li>
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-[16px] font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm font-medium text-[#181818]">
              <li>Blog</li>
              <li>Login</li>
              <li>Signup</li>
              <li>Terms & Conditions</li>
              <li>Help</li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-[16px] font-semibold mb-4 uppercase">
              Contact Info
            </h4>

            <p className="text-sm font-medium text-[#181818] leading-relaxed mb-6">
              Pegasus Tower, A-10, 8th Floor, Sector-68, Gautam Buddha Nagar,
              Noida, Uttar Pradesh, 201301
            </p>

            <div className="space-y-4 text-sm font-medium text-[#181818]">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-black flex items-center justify-center">
                  <img
                    src={icons.phone}
                    alt="Phone"
                    className="h-7 w-7"
                  />
                </div>
                <span>+91 11 40789940</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-black flex items-center justify-center">
                  <img
                    src={icons.email}
                    alt="Email"
                    className="h-7 w-7"
                  />
                </div>
                <span>help@opinionbureau.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-300 my-10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 text-sm font-medium text-[#181818]">
          <div>
            © 2025 Opinion Bureau. All Rights Reserved.
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <span>About Us</span>
            <span>|</span>
            <span>Privacy Policy</span>
            <span>|</span>
            <span>Cookie Policy</span>
            <span>|</span>
            <span>Reward Policy</span>
            <span>|</span>
            <span>Contact Us</span>
            <span>|</span>
            <span>FAQ’S</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
