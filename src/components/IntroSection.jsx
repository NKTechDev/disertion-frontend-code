import { motion } from "framer-motion";
import { Briefcase, FileText, Clock } from "lucide-react";

const stats = [
  { icon: <Briefcase className="w-6 h-6 text-sky-500" />, label: "Orders Completed", value: "11,000+" },
  { icon: <FileText className="w-6 h-6 text-sky-500" />, label: "Dissertation Experts", value: "2,000+" },
  { icon: <Clock className="w-6 h-6 text-sky-500" />, label: "Ongoing Projects", value: "1,300+" },
];

export default function IntroSection() {
  return (
    <motion.section
      className="w-full bg-white py-20 px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold text-gray-900"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          UK Dissertation Pundits
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Trusted academic partners for your dissertation success.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-sky-50 border border-sky-100 p-6 rounded-xl flex flex-col items-center shadow-sm"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {stat.icon}
              <div className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a
            href="#form"
            className="inline-block bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Get Dissertation Help Now
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
