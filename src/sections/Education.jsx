import { LinearGradient } from "react-text-gradients";
import { motion } from "framer-motion";
import { certifications, education } from "../constants/data";

const Education = () => {
  return (
    <section className="w-full flex justify-center mb-20 px-4" id="education">
      <motion.div
        className="flex flex-col w-full max-w-7xl items-center justify-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="w-full">
          <motion.h2
            className="mb-10 xl:text-5xl md:text-4xl sm:text-3xl text-2xl font-black !leading-normal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <LinearGradient gradient={["to left", "#ff9720 ,#fc0865"]}>
              Education & Certifications
            </LinearGradient>
          </motion.h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#32303a] rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Education</h3>
            <ul className="space-y-4">
              {education.map((item) => (
                <li key={`${item.school}-${item.degree}`} className="space-y-1">
                  <p className="text-white font-medium">{item.degree}</p>
                  <p className="text-gray-300">{item.school}</p>
                  <p className="text-gray-400 text-sm">{item.duration}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#32303a] rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Certifications</h3>
            <ul className="list-disc ml-5 space-y-2">
              {certifications.map((cert) => (
                <li key={cert} className="text-gray-300">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;

