import React from "react";

export default function JoinCTA() {
  return (
    <section className="bg-white py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="heading-xl font-inter text-[#181818] mb-4">
          Join Us for Exciting Polls & Paid Surveys!
        </h2>

        <p className="font-inter font-[500] text-[15px] text-[#000000] max-w-2xl mx-auto mb-8 leading-relaxed">
          Be part of a vibrant community where your voice matters. Sign up now
          to share your opinions, take part in fun polls, and earn real
          rewards—no strings attached!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className=" button w-[95px] h-[46px] rounded-md text-white body-md font-inter font-medium bg-gradient-to-r from-[#D31278] to-[#438CD9] hover:opacity-90 transition mx-auto sm:mx-0">
            Sign up
          </button>

          <button
            className="w-[95px] h-[46px] rounded-md body-md font-inter font-medium bg-white relative mx-auto sm:mx-0"
            style={{
              background:
                "linear-gradient(white, white) padding-box, linear-gradient(to right, #D31278, #438CD9) border-box",
              border: "1.5px solid transparent",
            }}
          >
            <span className="button bg-gradient-to-r from-[#D31278] to-[#438CD9] bg-clip-text text-transparent">
              Log in
            </span>
          </button>
        </div>

      </div>
    </section>
  );
}
