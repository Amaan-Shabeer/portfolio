import Image from "next/image";

const timelineData = [
  {
    title: "Website Development Services",
    description:"I build modern, fast, and scalable websites tailored to your business needs. From clean UI to secure backend systems, I deliver high-performance web solutions using the latest technologies. ✔ Custom Website Development ✔ Frontend & Backend Development ✔ Responsive & Mobile-Friendly Design ✔ API Integration & Authentication ✔ Performance Optimization & Deployment",
    image: "/p3.1.jpeg",
  },
  {
    title: "Digital Marketing Services",
    description:
      "I help businesses grow online through result-driven digital marketing strategies. From brand awareness to lead generation, I focus on measurable growth and ROI. ✔ SEO & Website Optimization ✔ Social Media Marketing ✔ Google & Meta Ads ✔ Content & Email Marketing ✔ Analytics & Conversion Tracking",
    image: "/p3.2.jpeg",
  },
  {
    title: "Social Media Marketing Services",
    description:
      "I help brands grow and engage their audience through effective social media strategies. From content creation to paid campaigns, I focus on reach, engagement, and conversions.✔ Social Media Strategy & Management ✔ Content Creation & Scheduling ✔ Facebook, Instagram & TikTok Ads ✔ Audience Growth & Engagement ✔ Performance Tracking & Reporting",
    image: "/p3.3.jpeg",
  },
];

export default function Skills() {
  return (
    <section className="bg-[#000000] py-20 md:px-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] text-center text-[#e6e0ef] font-[font500] mb-20">
          Our Services
        </h2>

        <div className="relative border-l border-white/20">
          {timelineData.map((item, index) => (
            <div
              key={index}
              className="relative mb-20 ml-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[13px] top-6 w-6 h-6 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_4px_40px_rgba(255,255,255,0.15)]" />

              {/* Image */}
              <div className={index % 2 === 0 ? "md:order-1" : "md:order-2"}>
                <div className="rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_4px_40px_rgba(255,255,255,0.15)] hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)] transition">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>

              {/* Content */}
              <div
                className={
                  `p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_4px_40px_rgba(255,255,255,0.15)] hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)] transition ${
                    index % 2 === 0 ? "md:order-2" : "md:order-1"
                  }`
                }
              >
                <h3 className="text-2xl font-semibold text-[#e6e0ef] mb-4">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
