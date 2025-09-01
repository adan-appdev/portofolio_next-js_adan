'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaInstagram, FaTwitter } from 'react-icons/fa';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Contact() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <motion.div
        className="text-center max-w-2xl w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl font-bold text-gray-800 dark:text-white mb-8"
          variants={itemVariants}
        >
          Sosial Media
        </motion.h1>

        <motion.div
          className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Follow Yaa Guyss</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.a
              href="https://github.com/adan-appdev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-4 bg-gray-800 hover:bg-gray-900 text-white rounded-md transition duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub className="text-3xl mb-2" />
              GitHub
            </motion.a>
            <motion.a
              href="https://www.instagram.com/xdhanci?igsh=MWZqM284aHVtYzFrMg=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-4 bg-pink-600 hover:bg-pink-700 text-white rounded-md transition duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaInstagram className="text-3xl mb-2" />
              Instagram
            </motion.a>
            <motion.a
              href="https://x.com/xdhanci?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-4 bg-blue-400 hover:bg-blue-500 text-white rounded-md transition duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaTwitter className="text-3xl mb-2" />
              Twitter
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
