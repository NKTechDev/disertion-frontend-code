import { Globe, GraduationCap, Settings, ShieldCheck } from "lucide-react";

const advantages = [
  {
    icon: <Globe className="text-sky-400 w-8 h-8" />,
    title: "Round-the-clock support",
    desc: "We’re always ready to help you with any project so you can count on a quick and helpful answer from our support team.",
  },
  {
    icon: <GraduationCap className="text-sky-400 w-8 h-8" />,
    title: "Qualified helpers",
    desc: "We provide you with thoroughly vetted helpers whose education and experience are relevant to your task.",
  },
  {
    icon: <Settings className="text-sky-400 w-8 h-8" />,
    title: "Fulfillment of all your requirements",
    desc: "The individual approach for every order ensures that we’ll match all your needs.",
  },
  {
    icon: <ShieldCheck className="text-sky-400 w-8 h-8" />,
    title: "100% confidentiality",
    desc: "Our cooperation will be completely confidential. We guarantee the safety of your personal data and won’t pass it to any third parties.",
  },
];

export default function Advantages() {
  return (
    <section id="advantages" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center text-gray-900 mb-12">
          Advantages
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {advantages.map((item, idx) => (
            <div key={idx} className="flex items-start gap-5">
              <div>{item.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
