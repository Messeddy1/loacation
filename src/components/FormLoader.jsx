import { FiMenu } from "react-icons/fi";

export default function FormLoader({
  style,
  number
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className=" text-gray-600 hover:text-[#FF385C]"
              >
                <FiMenu className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold text-gray-900">Edit Vehicle</h1>
            </div>
            <span className="text-gray-500 hidden sm:block">
              Welcome back, Admin!
            </span>
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <p className="text-gray-600 mb-6">Loading...</p>
        <div className={`${style}`}>
          {[...Array(number)].map((_, i) => (
            <div key={i} className="space-y-8">
              <div className="h-4 bg-gray-300 rounded w-20"></div>
              <div className="h-10 px-3 py-2  bg-gray-300 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
