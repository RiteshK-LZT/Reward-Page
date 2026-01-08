import React from "react";

const BIG = {
  width: "341px",
  height: "173px",
  borderRadius: "8px",
};

const SMALL = {
  width: "214px",
  height: "112px",
  padding: "10px 20px",
  gap: "16px",
  borderRadius: "8px",
  borderWidth: "1px",
};

export default function RewardsGrid() {
  return (
    <>
      <style>{`
        body { overflow-x: hidden; }

        @media (max-width: 1200px) {
          .reward-main-grid {
            grid-template-columns: 1fr !important;
          }
          .reward-left,
          .reward-right {
            margin-left: 0 !important;
            justify-content: center;
          }
        }

        @media (max-width: 900px) {
          .reward-left,
          .reward-right {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            place-items: center;
          }
        }

        @media (max-width: 640px) {
          .reward-left,
          .reward-right {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div className="w-full bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 py-8 md:py-16">

          <div className="flex flex-col gap-3 text-center mx-auto mb-10">
            <h2 className="stat-xl text-gradient">
              Choose From Exclusive Rewards
            </h2>
            <p className="font-[500] text-[18px] text-[#000000] max-w-[380px] mx-auto">
              From gift cards to cash, there's something for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 reward-main-grid">

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 reward-left">
              <BigCard bg="bg-black" img="/amazon.png" alt="Amazon" />
              <BigCard bg="bg-[#253747] lg:ml-20" img="/mastercard.png" alt="Mastercard" />
              <BigGradientCard img="/itunes.png" />
              <BigCard bg="bg-[#E21C39] lg:ml-20" img="/friday.png" alt="Friday" />
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:ml-32 reward-right">
              <UpiCard />
              <BlinkitCard />
              <DominosCard />
              <FlipkartCard />
              <BigBasketCard />
              <MyntraCard />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-16">
            <OlaMini />
            <BookMyShowMini />
            <UberMini />
            <PantaloonsMini />
            <ZomatoMini />
          </div>

        </div>
      </div>
    </>
  );
}

function BigCard({ bg, img, alt }) {
  return (
    <div style={BIG} className={`${bg} flex items-center justify-center`}>
      <img src={img} alt={alt} />
    </div>
  );
}

function BigGradientCard({ img }) {
  return (
    <div
      style={BIG}
      className="bg-[linear-gradient(135deg,#FF5F96_0%,#FF9F4A_25%,#A95CFF_50%,#4D7CFF_75%,#4DFFF3_100%)] flex items-center justify-center"
    >
      <img src={img} className="rounded-[8px]" alt="iTunes" />
    </div>
  );
}

function UpiCard() {
  return (
    <div style={SMALL} className="bg-white border border-[#E2E3E3] flex flex-col items-center justify-center">
      <div className="border border-[#E6D9D9] w-10 h-10 rounded-full flex items-center justify-center">
        <img src="/Upi.png" alt="UPI Transfer" />
      </div>
      <h1 className="font-bold text-[14px] mt-2">UPI Transfer</h1>
    </div>
  );
}

function BlinkitCard() {
  return (
    <div style={SMALL} className="bg-green-700 lg:ml-5 flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-full bg-[#F8CB46] flex items-center justify-center">
        <img src="/Blinkit.png" alt="Blinkit" />
      </div>
      <h1 className="text-white font-bold text-[16px] mt-2">Blinkit</h1>
    </div>
  );
}

function DominosCard() {
  return (
    <div style={SMALL} className="bg-[#006491] flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
        <img src="/Dominos.png" alt="Domino Pizza" />
      </div>
      <h1 className="text-white font-bold text-[16px] mt-2">Domino Pizza</h1>
    </div>
  );
}

function FlipkartCard() {
  return (
    <div style={SMALL} className="bg-blue-700 lg:ml-5 flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-full bg-[#FFE70B] flex items-center justify-center">
        <img src="/Flipkart.png" alt="Flipkart" />
      </div>
      <h1 className="text-white font-bold text-[16px] mt-2">Flipkart</h1>
    </div>
  );
}

function BigBasketCard() {
  return (
    <div style={SMALL} className="bg-black flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-full bg-[#A5CD39] flex items-center justify-center">
        <img src="/Bigbasket.png" alt="Big Basket" />
      </div>
      <h1 className="text-white font-bold text-[16px] mt-2">Big Basket</h1>
    </div>
  );
}

function MyntraCard() {
  return (
    <div
      style={SMALL}
      className="bg-gradient-to-r from-[#FE912D] to-[#F41CB2] lg:ml-5 flex flex-col items-center justify-center"
    >
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
        <img src="/Myntra.png" alt="Myntra" />
      </div>
      <h1 className="text-white font-bold text-[16px] mt-2">Myntra</h1>
    </div>
  );
}

function MiniWrapper({ img, label, circle }) {
  return (
    <div className="p-3 bg-white border border-[#E2E3E3] rounded-md flex flex-col items-center justify-center gap-4 shadow-[0_10px_30px_rgba(16,24,40,0.18)] hover:shadow-[0_16px_40px_rgba(16,24,40,0.24)] transition-shadow duration-300">
      <div className={`w-[52px] h-[52px] rounded-full ${circle ?? "border border-[#EFE9E9]"} flex items-center justify-center`}>
        <img src={img} alt={label} />
      </div>
      <p className="font-inter">{label}</p>
    </div>
  );
}

const OlaMini = () => <MiniWrapper img="/Ola.png" label="Ola" />;
const BookMyShowMini = () => <MiniWrapper img="/Myshow.png" label="Book My Show" circle="bg-[#E7384D]" />;
const UberMini = () => <MiniWrapper img="/Uber.png" label="Uber" circle="bg-black" />;
const PantaloonsMini = () => <MiniWrapper img="/Pantaloons.png" label="Pantaloons" circle="bg-[#00A28A]" />;
const ZomatoMini = () => <MiniWrapper img="/Zomato.png" label="Zomato" circle="bg-[#E23744]" />;
