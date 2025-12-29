"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -60]);

  return (
    <main className="bg-black text-white font-sans overflow-x-hidden">

      {/* HERO */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0"
        >
          {/* bạn có thể replace bằng hình ảnh nền hoặc gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black/80" />
        </motion.div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Automated & Custom Websites <br/>
            Designed to Convert
          </h1>

          <p className="mt-6 text-gray-400 text-lg">
            Launch stunning websites faster — with AI-ready templates or tailored expert builds.
          </p>

          <div className="mt-10 flex gap-4 justify-center">
            <Link href="/templates" className="btn-primary">
              Browse Templates
            </Link>
            <Link href="/contact" className="btn-outline">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
