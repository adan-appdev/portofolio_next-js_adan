import { AiOutlineLock } from 'react-icons/ai';

export default function Projects() {
  return (
    <div className="relative min-h-screen p-8 bg-gray-100 dark:bg-gray-900">
      <div className="absolute inset-0 filter blur-sm bg-gray-100 dark:bg-gray-900"></div>
      <div className="relative flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold text-gray-700 dark:text-gray-300 mb-8">Project Locked</h1>
        <AiOutlineLock className="w-48 h-48 text-gray-700 dark:text-gray-300" />
      </div>
    </div>
  );
}
