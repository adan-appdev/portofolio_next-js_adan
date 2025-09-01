"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800 px-4"
    >
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center justify-center">
        {/* Left Column: Text */}
        <div className="flex-1 text-left md:pr-8">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-4xl font-bold mb-2 dark:text-white"
          >
            Welcome My Portfolio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-8"
          >
            Akhdan | XI RPL C
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="space-x-4"
          >
            <Link
              href="/about"
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-all duration-300"
            >
              Tentang aku
            </Link>
            <Link
              href="/projects"
              className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition-all duration-300"
            >
              Project
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Photo */}
        <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Image
              src="/profile.jpg.jpg"
              alt="Profile Photo"
              width={300}
              height={300}
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
