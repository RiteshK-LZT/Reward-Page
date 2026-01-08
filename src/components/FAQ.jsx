import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How fast are rewards processed?",
      answer:
        "You can redeem your points for PayPal cash, Amazon gift cards, or other popular retailers. Minimum redemption starts at just $5 worth of points.",
    },
    {
      question: "Can I redeem rewards for cash?",
      answer:
        "Yes, rewards can be redeemed for cash via supported payment methods depending on your region.",
    },
    {
      question: "What happens if I unsubscribe?",
      answer:
        "You can unsubscribe anytime. Your earned rewards and points will remain available in your account.",
    },
    {
      question: "How many surveys can I take per day?",
      answer:
        "The number of surveys depends on your profile and availability. You can take as many as you qualify for.",
    },
  ];

  return (
    <section className="w-full bg-[#F6F4FF] py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="heading-lg mb-3">
          <span className="bg-gradient-to-r from-[#D31278] to-[#438CD9] bg-clip-text text-transparent">
            Got Questions?
          </span>
        </h2>

        <p className="font-[500] text-[18px] text-[#000000] mb-12 max-w-lg mx-auto">
          Find answers to the most frequently asked questions
          about our rewards platform.
        </p>

        {/* FAQ LIST */}
        <div className="space-y-4 text-left mb-6 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-md border border-[#E5E7EB]"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                className="w-full flex justify-between items-center px-4 md:px-6 py-4 text-[16px] font-[600] text-[#323539]"
              >
                {faq.question}
                <span
                  className={`transform transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>

              {openIndex === index && (
                <div className="px-4 md:px-6 pb-4 text-[14px] font-[500] text-[#323539]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* MESSAGE BOX */}
        <div className="bg-white rounded-md border border-[#E5E7EB] p-4 flex flex-col sm:flex-row items-end gap-3 max-w-4xl mx-auto">
          <textarea
            placeholder="Type your message here..."
            className="flex-1 w-full resize-none outline-none body-sm text-[#323539] placeholder:text-[#9CA3AF]"
            rows={3}
          />
          <button className=" button h-[27px] w-[62px] font-[600] rounded-full text-white text-[13px] bg-gradient-to-r from-[#D31278] to-[#438CD9]">
            Send
          </button>
        </div>

      </div>
    </section>
  );
}
