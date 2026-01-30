"use client"

import Grid1 from "@/components/photosGrid/grid1"
import Grid2 from "@/components/photosGrid/grid2"
import Grid3 from "@/components/photosGrid/grid3"
import Grid4 from "@/components/photosGrid/grid4"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


export default function GridCarousel() {
  return (
    <section id="Services" className="w-full relative mb-5 ">
      <Carousel
        className="w-full"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent>

          <CarouselItem>
            <Grid1/>
          </CarouselItem>

          <CarouselItem>
            <Grid2/>
          </CarouselItem>

          <CarouselItem>
            <Grid3/>
          </CarouselItem>

          <CarouselItem>
            <Grid4/>
          </CarouselItem>

        </CarouselContent>

        <CarouselPrevious className="absolute md:left-60 md:h-15 md:w-15 left-2 md:top-80 top-[235] -translate-y-1/2 md:bg-transparent" />
        <CarouselNext className="absolute md:right-60 md:h-15 md:w-15  right-2 md:top-80 top-[235] -translate-y-1/2 md:bg-transparent " />
      </Carousel>
    </section>
  )
}