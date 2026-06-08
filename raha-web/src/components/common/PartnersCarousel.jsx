"use client";
import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function PartnersCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const partners = [
    { src: "/assets/logos/partners/partner-imh-logo.webp", alt: "IMH" },
    {
      src: "/assets/logos/partners/partner-illuminations-logo.webp",
      alt: "Illuminations",
    },
    {
      src: "/assets/logos/partners/partner-cutis-international-logo.webp",
      alt: "Cutis International",
    },
    { src: "/assets/logos/partners/partner-ayurway-logo.webp", alt: "Ayurway" },
    {
      src: "/assets/logos/partners/partner-ashtanga-logo.webp",
      alt: "Ashtanga",
    },
    {
      src: "/assets/logos/partners/partner-zivanza-wellnes-logo.webp",
      alt: "Zivanaza Wellnes",
    },
    {
      src: "/assets/logos/partners/partner-clinica-errami-logo.webp",
      alt: "Clinica Errami",
    },
  ];

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      opts={{ align: "start", loop: true }}
    >
      <CarouselContent className="-ml-8 sm:-ml-52 2xl:-ml-60">
        {partners.map((partner, index) => (
          <CarouselItem key={index} className="pl-8 sm:pl-52 2xl:pl-60 basis-1/2 sm:basis-1/4 lg:basis-1/5">
            <div className="w-[150px] lg:w-[180px] 2xl:w-[218px] aspect-[218/75] flex items-center justify-center">
              <Image
                src={partner.src}
                alt={partner.alt}
                width={600}
                height={600}
                className="w-full h-full object-contain grayscale"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
