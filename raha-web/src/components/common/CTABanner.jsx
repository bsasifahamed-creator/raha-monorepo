import FadeUpSection from "../core/FadeUpAnimation";
import MainButton from "../core/MainButton";

export default function CTABanner() {
  return (
    <section>
      <div className="container">
        <div className="bg-[url('/assets/images/cta-banner-bg.webp')] bg-cover bg-center bg-no-repeat rounded-[12px] p-4 sm:p-5 xl:p-6 2xl:p-8 flex flex-col md:flex-row md:items-center gap-2 justify-between border border-white/10">
          <div className="flex flex-col gap-2">
            <FadeUpSection>
              <h2 className="font-cygre-semibold text-xl sm:text-2xl lg:text-[28px] xl:text-3xl 2xl:text-[32px] text-white leading-[1.2]">
                Your Lifestyle. Your Savings. Your Way.
              </h2>
            </FadeUpSection>
            <FadeUpSection>
              <p className="font-cygre-book text-sm xl:text-base text-white/50">
                Start your journey with Raha and experience the smarter
                way to live, shop, and save across UAE.
              </p>
            </FadeUpSection>
          </div>
          <FadeUpSection>
            <MainButton href="#">Get Started</MainButton>
          </FadeUpSection>
        </div>
      </div>
    </section>
  );
}
