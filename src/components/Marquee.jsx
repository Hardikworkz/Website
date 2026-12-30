/* eslint-disable react/prop-types */
import { motion } from "framer-motion";

function Marquee({ imagesurls, direction }) {
  return (
    <div className="flex w-full overflow-hidden">
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
        className="flex flex-shrink-0 gap-20 py-6 pr-20 sm:gap-28 sm:py-8 sm:pr-28 lg:gap-40 lg:py-10 lg:pr-40"
      >
        {imagesurls.map((url, index) => (
          <img key={index} src={url} alt="" className="h-5 w-auto sm:h-7" />
        ))}
      </motion.div>
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
        className="flex flex-shrink-0 gap-20 py-6 pr-20 sm:gap-28 sm:py-8 sm:pr-28 lg:gap-40 lg:py-10 lg:pr-40"
      >
        {imagesurls.map((url, index) => (
          <img key={index} src={url} alt="" className="h-5 w-auto sm:h-7" />
        ))}
      </motion.div>
    </div>
  );
}

export default Marquee;