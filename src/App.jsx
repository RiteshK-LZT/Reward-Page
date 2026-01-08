import HeroSection from "./components/HeroSection";
import Header from "./components/Header";
import Earning from "./components/Earning";
import RewardsGrid from "./components/RewardsGrid";
import RedeemSteps from "./components/RedeemSteps";
import Real from "./components/Real";
import Testimonials from "./components/Testimonials";
import InviteFriends from "./components/InviteFriends";
import TopEarners from "./components/TopEarners";
import FAQ from "./components/FAQ";
import JoinCTA from "./components/joinCTA";
import Footer from "./components/Footer";
export default function App() {
  return (
    <div className="w-full min-h-screen">
      <Header/>
      <HeroSection />
      <Earning/>
      <RewardsGrid/>
      <RedeemSteps/>
      <Real/>
      <Testimonials/>
      <InviteFriends/>
      <TopEarners/>
      <FAQ/>
      <JoinCTA/>
      <Footer/>
    </div>
  );
}
