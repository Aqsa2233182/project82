export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-indigo-700 text-white text-center px-6">
      <h1 className="text-5xl font-bold mb-6">Education Hub</h1>
      <p className="text-lg max-w-2xl">
        Welcome to the world of learning. Discover courses, resources, and skills to grow your knowledge.
      </p>
      <button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
        Start Learning
      </button>
    </div>
  );
}
