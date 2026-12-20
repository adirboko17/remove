import AfterWork, { Evening } from "../components/AfterWork";
import TrialBanner from "../components/TrialBanner";
import SizePicker from "../components/SizePicker";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import QuickPurchase from "../components/QuickPurchase";
import Benefits from "../components/Benefits";
import ShiftStories from "../components/ShiftStories";
import Comparison from "../components/Comparison";
import Installation from "../components/Installation";
import FootAnatomy from "../components/FootAnatomy";
import PressurePoints from "../components/PressurePoints";
import CushionZones from "../components/CushionZones";
import Reviews from "../components/Reviews";
import PreviousInsoles from "../components/PreviousInsoles";
import FitCheck from "../components/FitCheck";
import FitDialog from "../components/FitDialog";
import HomeTrial from "../components/HomeTrial";
import ProductPurchase from "../components/ProductPurchase";
import Questions from "../components/Questions";
import FinalOffer from "../components/FinalOffer";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import DetailsDialog from "../components/DetailsDialog";
import StoreInteractions from "../components/StoreInteractions";
export default function Home() {
  return (
    <>
      <TrialBanner />
      <SizePicker />
      <Navigation />
      <main>
        <div className="storefront">
          <Hero />
          <QuickPurchase />
        </div>
        <Benefits />
        <ShiftStories />
        <AfterWork />
        <div className="demonstrations">
          <Comparison />
          <PressurePoints />
          <FootAnatomy />
        </div>
        <CushionZones />
        <Evening />
        <Reviews />
        <PreviousInsoles />
        <div className="fitGuide"><Installation /><FitCheck /></div>
        <FitDialog />
        <HomeTrial />
        <ProductPurchase />
        <Questions />
        <FinalOffer />
      </main>
      <Footer />
      <CartDrawer />
      <DetailsDialog />
      <StoreInteractions />
    </>
  );
}
