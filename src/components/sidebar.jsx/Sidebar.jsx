import { CiUser } from "react-icons/ci";
import { SiGoogleadsense } from "react-icons/si";
import { MdOutlineInventory2 } from "react-icons/md";
import { GrProjects } from "react-icons/gr";
import { MdOutlineSupportAgent } from "react-icons/md";
import { CiSettings } from "react-icons/ci";

import { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="sm:hidden m-4 p-2 rounded bg-gray-800 text-white shadow-md"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? "Close menu" : "Open menu"}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/40 sm:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`bg-gray-300 h-full p-6 flex flex-col justify-between gap-6 fixed inset-y-0 left-0 z-20 w-64 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } sm:relative sm:translate-x-0 sm:top-auto sm:left-auto sm:w-60`}
      >
        <div>
          <h2 className="text-xl font-semibold mb-4">Menu</h2>
          <nav>
            <ul className="space-y-3 text-gray-700">
              <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
                <CiUser />
                User Management
              </li>
              <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
                <SiGoogleadsense />
                Leads
              </li>
              <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
                <MdOutlineInventory2 />
                Inventory
              </li>
              <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
                <GrProjects /> Projects
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
              <MdOutlineSupportAgent />
              Support
            </li>
            <li className="rounded-md px-3 py-2 hover:bg-gray-200 flex items-center gap-2">
              <CiSettings />
              Settings
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
