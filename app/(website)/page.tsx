"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [scale, setScale] = useState(1);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Image zoom after 1 sec
    const zoomTimer = setTimeout(() => {
      setScale(1.18);
    }, 1000);

    // Text reveal after zoom starts (1.3 sec)
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 1100);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(textTimer);
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* BACKGROUND SPLIT */}
      <div className="flex h-full w-full">
        {/* LEFT IMAGE */}
        <div className="relative w-[60%] h-full overflow-hidden">
          <Image
            src="/main-bg.jpg"
            alt="Career"
            fill
            priority
            className="object-cover transition-transform duration-1500 ease-out"
            style={{ transform: `scale(${scale})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* RIGHT BLACK */}
        <div className="w-[40%] h-full bg-black"></div>
      </div>

      {/* FULL-WIDTH CENTERED TEXT LAYER (NOT tied to left or right) */}
      {showText && (
        <motion.div
          className="absolute inset-0 flex flex-col items-start  ml-50 justify-center text-white  text-center pointer-events-none"
       
        >
          <motion.h1
            className="text-6xl font-bold max-w-[900px] leading-tight"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Where Human & Artificial
          </motion.h1>
          <motion.h1
            className="text-6xl font-bold max-w-[900px] leading-tight"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Legal Intelligence Blend
          </motion.h1>
          <motion.p
            className="mt-6 text-xl max-w-[800px]  text-start text-white/70"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Serving a wide range of clients for over a decade, JP Legal
            integrates the synergy of human and artificial legal intelligence to
            deliver unparalleled expertise and innovative solutions.
          </motion.p>

          <motion.button
            className="mt-8 px-8 py-4 bg-white text-black rounded-xl font-semibold pointer-events-auto hover:bg-gray-200 transition"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Get Started
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
