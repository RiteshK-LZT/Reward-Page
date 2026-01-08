export default function RedeemPage() {
  return (
    <section className="py-4 md:py-16 bg-[#F4F1FE]">
      <div className="max-w-6xl mx-auto px-4">
        <Header />
      </div>

      <div className="relative w-full h-auto lg:h-[430px]">
        <Background />
        <Steps />
      </div>
    </section>
  );
}

/* ---------------- HEADER ---------------- */

function Header() {
  return (
    <div className="flex flex-col gap-3 text-center max-w-[600px] mx-auto py-4 md:py-16">
      <h2 className="heading-lg bg-gradient-to-r from-[#D31278] to-[#438CD9] bg-clip-text text-transparent">
        Redeem & Relax – Claim Rewards
      </h2>

      <p className="font-inter font-[500] text-[18px] text-[#000000]">
        Turn your points into amazing rewards. Complete the process below,
        and leave the rest to us.
      </p>
    </div>
  );
}

/* ---------------- BACKGROUND IMAGE ---------------- */

function Background() {
  return (
    <div
      className="
        hidden lg:block
        absolute inset-0
        w-full h-full
        bg-[url('/Redeem.png')]
        bg-no-repeat
        bg-center
        bg-contain
      "
    />
  );
}

/* ---------------- STEPS ---------------- */

function Steps() {
  const steps = [
    {
      num: 1,
      color: "bg-[#7661B7]",
      text: "Check if your reward points meet the minimum limit — if yes, you're good to go!",
      icon: "/Tick.png",
      iconPos: "top-[209px] left-[20px]",
      shift: "lg:-translate-y-10",
    },
    {
      num: 2,
      color: "bg-[#D31278]",
      text: "Choose the redemption amount from the options shown. Easy-peasy.",
      icon: "/Cursor.png",
      iconPos: "-top-60 left-[22px]",
      shift: "lg:translate-y-65",
    },
    {
      num: 3,
      color: "bg-[#7661B7]",
      text: "Select the coupon & submit your request.",
      icon: "/Ticket.png",
      iconPos: "top-[209px] left-[45px]",
      shift: "lg:-translate-y-10",
    },
    {
      num: 4,
      color: "bg-[#D31278]",
      text: "Receive email confirmation.",
      icon: "/Email.png",
      iconPos: "-top-55 left-[48px]",
      shift: "lg:translate-y-60",
    },
    {
      num: 5,
      color: "bg-[#7661B7]",
      text: "Sit back! Your gift card code will arrive in your inbox within 10 working days.",
      shift: "lg:-translate-y-10",
    },
    {
      num: 6,
      color: "bg-[#D31278]",
      text: "Use your code and enjoy your gift card.",
      icon: "/Gift.png",
      iconPos: "-top-53 left-[80px]",
      shift: "lg:translate-y-60",
    },
  ];

  return (
    <div
      className="
        relative
        max-w-6xl mx-auto
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6
        gap-8
        text-center
        py-6
        px-4
      "
    >
      {steps.map((step, index) => (
        <StepItem key={index} {...step} />
      ))}
    </div>
  );
}

/* ---------------- SINGLE STEP ---------------- */

function StepItem({ num, color, text, icon, iconPos, shift }) {
  return (
    <div className={`col-span-1 ${shift} flex flex-col items-center`}>
      <div
        className={`w-8 h-8 rounded-full ${color} text-white flex items-center justify-center font-semibold`}
      >
        {num}
      </div>

      <div className="mt-2 relative max-w-[260px]">
        <p className="font-inter font-[500] text-[15px] text-[#000000]">
          {text}
        </p>

        {icon && (
          <img
            src={icon}
            className={`hidden lg:block absolute ${iconPos}`}
          />
        )}
      </div>
    </div>
  );
}
