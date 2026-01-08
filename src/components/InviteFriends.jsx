export default function InviteFriends() {
  return (
    <section className="w-full bg-gradient-to-r from-[#D31278] via-[#8B4BB7] to-[#438CD9]">
      
      {/* CONTENT CONTAINER */}
      <div className="max-w-6xl mx-auto py-10 md:py-16 text-white px-4">
        <div className="flex flex-col gap-3 max-w-[538px] mx-auto text-center">
          <h1 className="text-[#FFFFFF] text-[32px] font-[700] font-satoshi">
            Invite Friends, Get More!
          </h1>
          <p className="text-[18px] text-center font-[500] text-[#FFFFFF]">
            Share your referral link and get 100 points for each friend who signs up and completes their first survey.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mt-[48px]">

          {/* IMAGE */}
          <div className="rounded-lg overflow-hidden max-w-[520px] mx-auto lg:mx-0">
            <img
              src="/Frame 1597881725.png"
              alt="Invite friends"
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <h3 className="heading-md mb-4">
              How It Works
            </h3>

            <p className="text-[14px] font-[500] font-inter text-[#FFFFFF] max-w-md mx-auto lg:mx-0">
              Invite your friends to join Opinion Bureau and enjoy bonus
              rewards when they sign up and complete their first activity.
              A little share can bring you a lot of joy!
            </p>

            <div className="flex justify-center lg:justify-start">
              <button className=" button btn-text-md px-6 py-3 rounded-md bg-white text-[#111827] mt-[26px]">
                Read More
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
