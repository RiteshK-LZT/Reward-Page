import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full bg-white relative overflow-hidden py-10 md:py-16">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row gap-8 md:gap-5">

          {/* LEFT CONTENT */}
          <div className="flex flex-col gap-6 md:w-1/2">
            <div className="flex flex-col gap-3">
              <h1 className="heading-first text-gradient text-center md:text-left">
                Turn Your Opinions into Real Rewards Today!
              </h1>

              <p className="stat-mh text-center md:text-left">
                Your thoughts = Points. Points = Gifts. Get started{" "}
                <br className="hidden md:block" />
                and start earning!
              </p>
            </div>

            <div className="flex self-center md:self-start">
              <button className="button py-4 px-6 rounded-md text-[16px] md:text-[18px] text-white font-semibold bg-gradient-to-r from-[#D31278] to-[#438CD9]">
                Join Us & Start Earning
              </button>
            </div>

            <div className="flex gap-6 mt-6 md:mt-8 flex-wrap justify-center md:justify-start">
              <Stat value="10K+" label="Happy Users" />
              <Stat value="₹5L+" label="Rewards Given" />
              <Stat value="50K+" label="Surveys Completed" />
            </div>
          </div>

          {/* RIGHT IMAGE CARD */}
          <div
            className="
              w-full
              md:w-1/2
              bg-cover
              bg-center
              bg-no-repeat
              rounded-xl
              flex
              relative
              md:-right-[75px]
              min-h-[360px]
              md:min-h-auto
            "
            style={{ backgroundImage: "url(/hero.png)" }}
          >
            <div
              className=" absolute inset-x-0 bottom-6 flex flex-col gap-4 p-6 md:static md:inset-auto md:bottom-auto md:p-24 md:mt-[156px]"
            >
              <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-[240px] md:max-w-full mx-auto md:mx-0 md:ml-6">
                <p className="text-[16px] md:text-[24px] font-normal text-black mt-2 md:mt-4">
                  Hello! 👋
                </p>

                <p className="text-[18px] md:text-[24px] font-bold leading-[24px] md:leading-[28.8px] text-black mt-3 md:mt-4 max-w-[200px] md:max-w-full mx-auto md:mx-0 text-center md:text-left">
                  Need help? <br />
                  Let our experts guide you.
                </p>


                <button className=" button w-[180px] md:w-[191px] h-[42px] md:h-[54px] rounded-md bg-gradient-to-r from-[#D31278] to-[#438CD9] text-white text-[14px] md:text-[18px] font-semibold mt-4">
                  Send a message
                </button>

                <p className="text-[11px] md:text-[14px] text-black leading-[16px] md:leading-[21px] mt-3">
                  *We're quick! Expect a friendly reply within 24 hours on working days.
                </p>
              </div>


            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center md:text-left">
      <p className="text-[24px] md:text-[32px] font-bold text-[#2B2D2F]">
        {value}
      </p>
      <p className="stat-mh mt-2 md:mt-4">{label}</p>
    </div>
  );
}
