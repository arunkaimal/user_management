const Searchbar = ({ searchTerm, onSearch }) => (
  <div className="mb-4">
    <label className="block mb-2 font-medium text-gray-700">
      Search by name, phone, or email
    </label>
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search by name, phone or email"
      className="w-full px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

export default Searchbar;
