export default function Testimonials() {
  return (
    <section className="w-full bg-[#F6F4FF] py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* TOP FEATURED TESTIMONIAL */}
        <div className="bg-gradient-to-r from-[#D31278] to-[#438CD9] rounded-[10px] p-6 md:p-8 flex flex-col md:flex-row items-center text-white shadow-lg">
          
          <div className="flex items-start gap-6 flex-1 flex-col md:flex-row">
            <img
              src="/Image.png"
              alt="Rajesh Kumar"
              className="w-[99px] h-[99px] rounded-full border-[3px] border-[#FFFFFF] object-cover shrink-0 mt-0 md:mt-16"
            />

            <div className="flex flex-col">
              <img
                src="/image 9.png"
                alt="Quote"
                className="w-[60px] h-[60px] mb-[24px]"
              />

              <p className="text-white text-[23px] font-semibold font-inter">
                "I earned ₹5,000 in just 2 months! The surveys are actually fun
                and the rewards come fast."
              </p>

              <div>
                <div className="flex justify-between mt-[24px]">
                  <p className="text-[#FFFFFF] text-[20px] font-[500] font-satoshi">
                    Rajesh Kumar
                  </p>
                  <p className="font-[700] text-[24px] text-[#FEAE03]">₹5,000</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#FFFFFF] text-[13px] font-[500]">
                    Mumbai
                  </p>
                  <p className="text-[#FFFFFF] text-[13px] font-[500]">
                    Total Earned
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <TestimonialCard img="/R1.png" />
          <TestimonialCard img="/R2.png" />
          <TestimonialCard img="/R3.png" />
          <TestimonialCard img="/R4.png" />
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className=" button btn-text-lg px-6 py-4 rounded-[6px] text-[#FFFFFF] bg-gradient-to-r from-[#7C3AED] to-[#DB2777] shadow-md mt-[32px]">
            Share Your Story & Get Extra Points!
          </button>
        </div>

      </div>
    </section>
  );
}

function TestimonialCard({ img }) {
  return (
    <div className="bg-white rounded-[4px] gap-6 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.08)] border-[1.5px] border-transparent hover:border-[#438CD9] transition">
      
      <div className="flex items-center gap-3 mb-3">
        <img
          src={img}
          alt="Rajesh Kumar"
          className="w-[54px] h-[54px] rounded-full object-cover"
        />

        <div className="max-w-[126px] gap-2">
          <div className="text-[#2C2D2D] text-[20px] font-satoshi font-medium">
            Rajesh Kumar
          </div>

          <div className="flex text-[#FBBC05]">
            {["★", "★", "★", "★", "☆"].map((star, i) => (
              <span
                key={i}
                className="inline-flex items-center justify-center"
                style={{
                  width: "16.6px",
                  height: "16.6px",
                  fontSize: "16.6px",
                  lineHeight: "16.6px",
                }}
              >
                {star}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-[24px]">
        <p className="text-[#2C2D2D] text-[14px] font-medium font-inter">
          I earned ₹5,000 in just 2 months! The surveys are actually fun and
          the rewards come fast.
        </p>

        <div className="flex justify-between items-center mt-[24px]">
          <span className="body-xs text-[#6B7280]">Mumbai</span>
          <span className="body-sm font-semibold text-[#22C55E]">₹5,000</span>
        </div>
      </div>
    </div>
  );
}
