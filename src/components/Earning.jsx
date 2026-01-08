export default function Earning() {
  return (
    <section className="w-full bg-[#F6F4FF]">
      <div className="max-w-6xl mx-auto py-10 md:py-16 px-4">
        <div className="flex flex-col gap-8 max-w-[568px] mx-auto">
          <div className="flex flex-col mx-auto text-center gap-3">
            <h1 className="heading-lg text-gradient">
              Earning rewards is simpler than ever
            </h1>
            <p className="max-w-[420px] mx-auto text-[18px] font-[500] text-[#000000]">
              Give your opinion, enjoy the vibe, and watch the earnings roll in.
            </p>
          </div>

          <div className="rounded-[34px] h-3 bg-gradient-to-r from-[#7C3AED] to-[#DB2777]"></div>

          <p className="font-inter mx-auto text-[20px] font-[500] bg-gradient-to-r from-[#D31278] to-[#438CD9] bg-clip-text text-transparent text-center">
            Step 3 of 3 – Earn Rewards Fast
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="flex flex-col px-5 py-[30px] gap-6 border rounded-md border-[#E2E3E3] bg-white">
            <div className="flex flex-col mx-auto rounded-full items-center justify-center w-[64px] h-[64px] bg-[#5967F2]">
              <img src="/circle.png" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-4 mx-auto text-center">
              <h3 className="text-[24px] font-[700] font-bold text-[#222222]">
                Join & Complete Your Profile
              </h3>
              <p className="text-[#191919] text-[16px] font-[500] font-inter">
                Tell us a bit about yourself so we can match you with the right surveys.
              </p>
            </div>
          </div>

          <div className="flex flex-col px-5 py-[30px] gap-6 border rounded-md border-[#E2E3E3] bg-white">
            <div className="flex flex-col mx-auto rounded-full items-center justify-center w-[64px] h-[64px] bg-[#14A47A]">
              <img src="/circle.png" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-4 mx-auto text-center">
              <h3 className="text-[24px] font-[700] font-bold text-[#222222]">
                Join & Complete Your Profile
              </h3>
              <p className="text-[#191919] text-[16px] font-[500] font-inter">
                Tell us a bit about yourself so we can match you with the right surveys.
              </p>
            </div>
          </div>

          <div className="flex flex-col px-5 py-[30px] gap-6 border rounded-md border-[#E2E3E3] bg-white">
            <div className="flex flex-col mx-auto rounded-full items-center justify-center w-[64px] h-[64px] bg-[#EA700B]">
              <img src="/circle.png" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-4 mx-auto text-center">
              <h3 className="text-[24px] font-[700] font-bold text-[#222222]">
                Join & Complete Your Profile
              </h3>
              <p className="text-[#191919] text-[16px] font-[500] font-inter">
                Tell us a bit about yourself so we can match you with the right surveys.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button className=" button flex btn-text-lg px-6 py-4 mx-auto rounded-[6px] text-white bg-gradient-to-r from-[#7C3AED] to-[#DB2777] mt-8">
          Get Started Now
        </button>
      </div>
    </section>
  );
}
