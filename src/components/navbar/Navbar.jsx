import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-gray-200 shadow-lg">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <h1 className="text-lg font-semibold text-gray-900">User Management</h1>
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            className="text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition text-sm md:text-base"
            to="/channelpartner"
          >
            Channel Partner
          </Link>
          <Link
            className="text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition text-sm md:text-base"
            to="/builders"
          >
            Builders
          </Link>
          <button className="bg-black hover:bg-gray-800 py-2 px-3 md:px-4 rounded text-white transition text-sm md:text-base">
            Add Builder
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
