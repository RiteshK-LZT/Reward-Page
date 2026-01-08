import { GoTrophy } from "react-icons/go";
import { FaRegChessQueen } from "react-icons/fa6";
import { SlBadge } from "react-icons/sl";

export default function TopEarners() {
  return (
    <section className="w-full bg-white py-10 md:py-16">
      <div className="max-w-6xl mx-auto text-center px-4">

        <h2 className="heading-lg mb-3">
          <span className="bg-gradient-to-r from-[#D31278] to-[#438CD9] bg-clip-text text-transparent">
            Top Earners{"  "}of the year
          </span>
        </h2>

        <p className="font-[500] text-[18px] text-[#000000] max-w-xl mx-auto mb-8">
          See how you stack up against other survey takers. Climb <br />
          the ranks and earn exclusive badges!
        </p>

        <div className="inline-flex rounded-md border border-[#438CD9] overflow-hidden">
          <button className="button stat-md text-[#FFFFFF] px-[55px] py-[17px] bg-gradient-to-r from-[#D31278] to-[#438CD9]">
            Year
          </button>
          <button className="button stat-mb px-[21px] py-[17px] text-[#111827] bg-white">
            All time
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 mt-12">

          {/* 2nd */}
          <div className="flex flex-col gap-2 p-4 rounded-xl bg-gradient-to-b from-[#FDBA00] to-[#FF8A00] md:mt-[53px]
                          shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
            <div className="flex justify-end">
              <GoTrophy className="w-7 h-7 text-white" />
            </div>

            <div className="flex flex-col items-center gap-8">

              <div className="relative flex justify-center">
                <img
                  src="/Ellipse 164.png"
                  className="rounded-full w-19 h-19 border-2 border-white"
                />
                <div className="absolute top-15 right-6 bg-white text-black w-6 h-6 rounded-full flex items-center justify-center shadow text-xs font-semibold">
                  2
                </div>
              </div>

              <div className="flex flex-col items-center">
                <p className="font-bold text-[18px] text-[#FFFFFF]">Rajesh K.</p>

                <p className="text-[28px] font-[700] text-white mt-3">
                  2,850 Points
                </p>

                <p className="body-xs text-white mt-6">Points</p>

                <button className=" button border-[2px] border-[#FFFFFF] text-[#FFFFFF] text-[18px] font-[700] px-6 py-[10px] rounded-full mt-6">
                  Survey King
                </button>
              </div>

            </div>
          </div>

          {/* 1st */}
          <div className="flex flex-col gap-2 p-4 rounded-xl bg-gradient-to-b from-[#D31278] to-[#438CD9]
                          shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
            <div className="flex justify-end">
              <FaRegChessQueen className="w-7 h-7 text-[#FFB401]" />
            </div>

            <div className="flex flex-col items-center gap-8">

              <div className="relative flex justify-center">
                <img
                  src="/Ellipse 164.png"
                  className="rounded-full w-19 h-19 border-2 border-white"
                />
                <div className="absolute top-15 right-6 bg-white text-black w-6 h-6 rounded-full flex items-center justify-center shadow text-xs font-semibold">
                  1
                </div>
              </div>

              <div className="flex flex-col items-center">
                <p className="font-bold text-[18px] text-[#FFFFFF]">Rajesh K.</p>

                <p className="text-[28px] font-[700] text-[#FFB401] mt-3">
                  3,000 Points
                </p>

                <p className="body-xs text-white mt-6">Points</p>

                <button className=" button border-[2px] border-[#FFFFFF] text-[#FFFFFF] text-[18px] font-[700] px-6 py-[10px] rounded-full mt-6">
                  Survey King
                </button>
              </div>

            </div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col gap-2 p-4 rounded-xl bg-gradient-to-b from-[#FDBA00] to-[#FF8A00] md:mt-[93px]
                          shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
            <div className="flex justify-end">
              <SlBadge className="w-7 h-7 text-white" />
            </div>

            <div className="flex flex-col items-center gap-8">

              <div className="relative flex justify-center">
                <img
                  src="/Ellipse 164.png"
                  className="rounded-full w-19 h-19 border-2 border-white"
                />
                <div className="absolute top-15 right-6 bg-white text-black w-6 h-6 rounded-full flex items-center justify-center shadow text-xs font-semibold">
                  3
                </div>
              </div>

              <div className="flex flex-col items-center">
                <p className="font-bold text-[18px] text-[#FFFFFF]">Rajesh K.</p>

                <p className="text-[28px] font-[700] text-white mt-3">
                  2,500 Points
                </p>

                <p className="body-xs text-white mt-6">Points</p>

                <button className=" button border-[2px] border-[#FFFFFF] text-[#FFFFFF] text-[18px] font-[700] px-6 py-[10px] rounded-full mt-6">
                  Survey King
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
