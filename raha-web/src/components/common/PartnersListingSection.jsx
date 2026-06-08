import FadeUpSection from "../core/FadeUpAnimation";
import PartnersCarousel from "./PartnersCarousel";

export default function PartnersListingSection() {
  return (
    <div className="container">
      <div className="flex flex-col gap-4 sm:gap-8">
        <FadeUpSection>
          <h2 className="font-cygre-semibold text-lg sm:text-xl xl:text-2xl text-[#9a9a9a] text-center">
            Trusted by leading healthcare & lifestyle partners
          </h2>
        </FadeUpSection>
        <div>
          <FadeUpSection>
            <PartnersCarousel />
          </FadeUpSection>
        </div>
      </div>
    </div>
  );
}
