import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Pagination from "./components/pagination/Pagination";
import Sidebar from "./components/sidebar.jsx/Sidebar";
import ChannelPartner from "./components/channelPartners/ChannelPartners";
import ImageView from "./components/pagination/ImageView";

import { Routes, Route } from "react-router-dom";
import Builders from "./components/builders/Builders";
function App() {
  return (
    <>
      <div className="h-screen flex flex-col overflow-hidden">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <div className="flex-1 overflow-x-hidden overflow-y-auto p-2 sm:p-4">
            <Routes>
              <Route path="/" element={<Pagination />} />
              <Route path="/image/:id" element={<ImageView />} />
              <Route path="/channelpartner" element={<ChannelPartner />} />
              <Route path="/builders" element={<Builders />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
