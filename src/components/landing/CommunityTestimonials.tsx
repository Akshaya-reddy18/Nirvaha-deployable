import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import type { CarouselApi } from '../ui/carousel';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';

const themeGradient = 'bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400';

type Testimonial = {
  text: string;
  name: string;
  title?: string;
  avatar: string;
  rating?: number;
};

const testimonials: Testimonial[] = [
  {
    text:
      'Nirvaha has been a divine blessing in my spiritual journey. The sacred community and compassionate guidance helped me transcend my anxiety and discover my inner light.',
    name: 'Sarah Johnson',
    title: 'Seeker',
    avatar: 'https://i.pravatar.cc/120?img=47',
    rating: 5,
  },
  {
    text:
      "The healers at Nirvaha truly understand the soul's language. Someone who speaks to my spiritual essence made all the difference in my transformation.",
    name: 'Michael Chen',
    title: 'Explorer',
    avatar: 'https://i.pravatar.cc/120?img=15',
    rating: 5,
  },
  {
    text:
      'Finding a safe, uplifting space where I feel seen and gently guided was life‑changing. I carry more peace into every day now.',
    name: 'Aarav',
    title: 'Product Manager • Bengaluru',
    avatar: 'https://i.pravatar.cc/120?img=7',
    rating: 5,
  },
  {
    text:
      'From meditations to sound healing, everything feels crafted with heart. I softened into trust and clarity.',
    name: 'Meera',
    title: 'Designer • Mumbai',
    avatar: 'https://i.pravatar.cc/120?img=32',
    rating: 5,
  },
];

// Small helper to render rating stars
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center justify-center gap-2 text-emerald-500">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-emerald-500" />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="relative h-full rounded-3xl border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/30 to-white shadow-[0_20px_40px_-20px_rgba(16,185,129,0.25)] p-8 md:p-10 flex flex-col">
      <div className="mx-auto -mt-12 mb-6 inline-flex items-center justify-center rounded-full bg-white p-1 shadow-md">
        <Avatar className="size-20 border-2 border-emerald-200">
          <AvatarImage src={t.avatar} alt={t.name} />
          <AvatarFallback>{t.name[0]}</AvatarFallback>
        </Avatar>
      </div>
      <Stars count={t.rating ?? 5} />
      <div className="relative mt-6 text-center text-slate-700">
        <Quote className="absolute -left-2 -top-2 h-6 w-6 text-emerald-400" />
        <p className="mx-auto max-w-[48ch] text-lg leading-relaxed md:text-xl">
          {t.text}
        </p>
      </div>
      <div className="mt-8 text-center">
        <p className="text-xl font-semibold text-slate-900">{t.name}</p>
        {t.title && <p className="text-sm text-slate-600">{t.title}</p>}
      </div>
      <Heart className="absolute right-5 top-5 h-5 w-5 text-emerald-400" />
    </div>
  );
}

const CommunityTestimonials: React.FC = () => {
  const [api, setApi] = React.useState<CarouselApi | null>(null);
  const [selected, setSelected] = React.useState(0);

  // Autoplay loop effect
  React.useEffect(() => {
    if (!api) return;
    const timer = setInterval(() => api.scrollNext(), 4000);
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on('select', onSelect);
    return () => {
      clearInterval(timer);
      api.off('select', onSelect);
    };
  }, [api]);

  return (
    <section className="px-2 py-20 md:py-32 min-h-screen flex items-center">
      <div className="max-w-7xl w-full mx-auto bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 backdrop-blur-xl border border-emerald-100 fade-up">
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-teal-800 mb-5">
            What Our <span className={`${themeGradient} bg-clip-text text-transparent`}>Community Feels</span>
          </h2>
          <p className="text-xl md:text-2xl text-teal-700 max-w-3xl mx-auto">
            Gentle reflections from people who use Nirvaha to create space for their emotions, one day at a time.
          </p>
        </div>

        <Carousel
          className="relative"
          opts={{ align: 'start', loop: true }}
          setApi={setApi}
        >
          <CarouselContent>
            {testimonials.map((t, i) => (
              <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/2">
                <div className="h-full px-2 md:px-4">
                  <TestimonialCard t={t} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        {/* Dots pagination */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {api?.scrollSnapList().map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              className={`size-2.5 rounded-full transition-all ${selected === i ? 'bg-emerald-500' : 'bg-emerald-200'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityTestimonials;


