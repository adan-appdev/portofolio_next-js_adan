import { FaHtml5, FaCss3Alt, FaJs, FaReact } from 'react-icons/fa';
import { SiNextdotjs, SiFlutter } from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: <FaHtml5 size={40} color="#E34F26" /> },
  { name: 'CSS', icon: <FaCss3Alt size={40} color="#1572B6" /> },
  { name: 'JavaScript', icon: <FaJs size={40} color="#F7DF1E" /> },
  { name: 'React', icon: <FaReact size={40} color="#61DAFB" /> },
  { name: 'Next.js', icon: <SiNextdotjs size={40} color="#000000" /> },
  { name: 'Flutter', icon: <SiFlutter size={40} color="#02569B" /> },
];

export default function Skills() {
  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900">
      <h1 className="text-4xl font-bold mb-8 text-center dark:text-white">My Skills</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-gray-700"
          >
            <div className="mb-3 transition-transform duration-300 hover:scale-110">
              {skill.icon}
            </div>
            <span className="text-lg font-semibold text-gray-800 dark:text-white tracking-wide">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
      <p className="text-center mt-8 text-gray-700 dark:text-gray-300">
        guys ini skills yang aku pelajari ya dan aku masoh belum begitu mahir, tapi tenang aku akan terus belajar tentang ini semua kok
      </p>
    </div>
  );
}
