import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Bill W***',
    text: 'This service helped me many times when I had challenging tasks...',
  },
  {
    name: 'Chris N***',
    text: 'My student life would have been much more comfortable if I had known...',
  },
  {
    name: 'Sophie A***',
    text: 'Truly professional writers! The help I received exceeded expectations.',
  },
  {
    name: 'Liam D***',
    text: 'Fast delivery and expert insight. I’m very satisfied.',
  },
  {
    name: 'Olivia R***',
    text: 'Fantastic support team. Everything was smooth from start to finish.',
  },
  {
    name: 'James K***',
    text: 'Clear communication and excellent writing—thank you!',
  },
  {
    name: 'Emily Z***',
    text: 'Highly reliable and accurate service, perfect for tight deadlines.',
  },
  {
    name: 'Michael T***',
    text: 'Friendly experts and precise results. I recommend it.',
  },
  {
    name: 'Isabella H***',
    text: 'Was nervous at first, but they really impressed me!',
  },
  {
    name: 'Daniel B***',
    text: 'Very thorough and knowledgeable. Will order again.',
  },
];

export default function Testimonials() {
  return (
    <section id='testimonials' className="py-16 bg-[#f5f7fd] text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">Testimonials</h2>

      <div className="max-w-6xl mx-auto px-4">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination]}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-xl shadow-md p-6 text-left h-full">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-sky-400 text-3xl">👤</div>
                  <div>
                    <p className="font-semibold text-gray-800">{t.name}</p>
                    <div className="text-yellow-400">★★★★★</div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">{t.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
