import { FiStar, FiUsers, FiAward, FiSmile } from "react-icons/fi";

export default function RealStories() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-6xl mx-auto py-10 md:py-16 px-4">
        <div className="flex flex-col gap-3 max-w-[538px] mx-auto text-center">
          <h1 className="heading-lg text-gradient">
            Real Stories from Real Earners
          </h1>
          <p className="max-w-[460px] mx-auto text-[18px] text-center font-[500] text-[#000000]">
            Don't take our word for it, hear from those who've earned big with us.
          </p>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <StatCard
            icon={<FiStar />}
            value="4.9"
            label="Average Rating"
          />

          <StatCard
            icon={<FiUsers />}
            value="10k+"
            label="Happy Users"
          />

          <StatCard
            icon={<FiAward />}
            value="₹5L+"
            label="Rewards Paid"
          />

          <StatCard
            icon={<FiSmile />}
            value="99%"
            label="User Satisfaction"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- STAT CARD ---------------- */

function StatCard({ icon, value, label }) {
  return (
    <div
      className="
        bg-white
        rounded-[4px]
        p-5
        flex
        flex-col
        items-center
        justify-center
        border
        border-[#E2E3E3]
        gap-6
        shadow-[0_12px_30px_rgba(0,0,0,0.08)]
      "
    >
      <div className="w-[54px] h-[54px] rounded-full bg-gradient-to-br from-[#D31278] to-[#438CD9] flex items-center justify-center text-[#EEEEEE] text-[32px]">
        {icon}
      </div>

      <div classNmae="flex flex-col mx-auto text-center gap-3">
        <div className="heading-sm text-center">{value}</div>
        <div className="text-[16px] font-[500] text-[#000000]">
          {label}
        </div>
      </div>
    </div>
  );
}
