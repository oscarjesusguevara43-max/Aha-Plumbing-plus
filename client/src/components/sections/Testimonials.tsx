import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Sarah Jenkins",
    text: "Aha Plumbing saved the day! We had a burst pipe at 2am and they arrived within 30 minutes. Professional, clean, and fair pricing.",
    stars: 5,
    location: "Surrey, BC"
  },
  {
    name: "Michael Chen",
    text: "Excellent service on our water heater installation. The technician was knowledgeable and took the time to explain everything.",
    stars: 5,
    location: "Richmond, BC"
  },
  {
    name: "David Smith",
    text: "Reliable and honest. I've used them for three different properties now and they never disappoint. Highly recommended.",
    stars: 5,
    location: "Delta, BC"
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h4 className="text-destructive font-bold uppercase tracking-wider mb-2 text-sm">Testimonials</h4>
          <h2 className="text-4xl font-heading font-bold text-primary mb-4">What Our Clients Say</h2>
        </div>

        <Carousel className="max-w-4xl mx-auto">
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/1 lg:basis-1/1">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm text-center border border-gray-100 mx-4">
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-700 font-light italic mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-primary text-lg">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.location}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 border-primary text-primary hover:bg-primary hover:text-white" />
          <CarouselNext className="hidden md:flex -right-12 border-primary text-primary hover:bg-primary hover:text-white" />
        </Carousel>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-white font-bold px-8 py-6"
            onClick={() => window.open('https://search.google.com/local/writereview?placeid=ChIJY2-GuHDZlVQRipvzOubmAA0', '_blank')}
          >
            Leave a Review
          </Button>
        </div>
      </div>
    </section>
  );
}
