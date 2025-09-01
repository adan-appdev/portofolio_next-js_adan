'use client';

import { motion } from 'framer-motion';
import { FaUser, FaGraduationCap, FaLightbulb, FaUserCircle } from 'react-icons/fa';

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

export default function About() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Section */}
        <motion.div
          className="text-center mb-8"
          variants={itemVariants}
        >
          <motion.div
            className="inline-block p-1 bg-white dark:bg-gray-700 rounded-full shadow-lg mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src="/about_foto.jpg"
              alt="Profile Picture"
              className="w-24 h-24 rounded-full object-cover"
            />
          </motion.div>
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">Tentang Aku</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Oke guys agar lebih kenal aku kalian bisa baca di bawah ini yaa</p>
        </motion.div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center mb-3">
              <FaUser className="text-2xl text-blue-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">adan</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Akhdan Abbiyyu Adrianto</p>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center mb-3">
              <FaGraduationCap className="text-2xl text-green-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Software Enginer</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300">SMKN 8 Malang</p>
          </motion.div>


          <motion.div
            className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 md:col-span-2"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center mb-3">
              <FaLightbulb className="text-2xl text-yellow-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Kegiatan Sehari-hari</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Oke guys jadi kegiatan sehari hari ku biasanya saya sekolah dan sepulang sekolah saya selalu ada kegiatan organisasi karena saya mengikuti 2 organisasi yaitu Osis dan Paskibra, dan di weekend saya selalu menyempatkan waktu untuk bermain dengan teman teman saya .
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
