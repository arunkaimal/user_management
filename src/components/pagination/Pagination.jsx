import { useEffect, useState } from "react";
import Searchbar from "../searchbar/Searchbar";
import EmployeeCard from "./EmployeeCard";

const constant = 10;
const Pagination = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/users?limit=200");
    const json = await data.json();
    setProducts(json.users || []);
  };

  const normalSearch = searchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    if (!normalSearch) return true;

    const fullName =
      `${product.firstName || ""} ${product.lastName || ""}`.toLowerCase();
    const nameMatch = fullName.includes(normalSearch);
    const emailMatch = (product.email || "")
      .toLowerCase()
      .includes(normalSearch);
    const phoneMatch = (product.phone || "")
      .toLowerCase()
      .includes(normalSearch);

    return nameMatch || emailMatch || phoneMatch;
  });

  let totalProducts = filteredProducts.length;
  let noOfPages = Math.ceil(totalProducts / constant);

  const startIndex = (currentPage - 1) * constant;
  const endIndex = startIndex + constant;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= noOfPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    if (currentPage > noOfPages) {
      setCurrentPage(noOfPages || 1);
    }
  }, [currentPage, noOfPages]);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Searchbar
        searchTerm={searchTerm}
        onSearch={(value) => {
          setSearchTerm(value);
          setCurrentPage(1);
        }}
      />
      <div className="overflow-x-auto w-full">
        <table className="border-collapse border border-gray-300 w-full min-w-max">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
                Name
              </th>
              <th className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
                Email
              </th>
              <th className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
                Gender
              </th>
              <th className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
                Phone
              </th>
              <th className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
                Thumbnail
              </th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.length > 0 ? (
              currentProducts.map((p) => (
                <EmployeeCard key={p.id} employee={p} />
              ))
            ) : (
              <tr>
                <td
                  className="border border-gray-300 px-2 sm:px-4 py-8 text-center text-gray-500 text-sm sm:text-base"
                  colSpan={5}
                >
                  No users found for "{searchTerm}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-center mt-4 gap-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-2 sm:px-4 py-2 text-sm sm:text-base bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Previous
        </button>
        {Array.from({ length: noOfPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-2 sm:px-4 py-2 text-sm sm:text-base rounded ${
              currentPage === page
                ? "bg-blue-700 text-white"
                : "bg-blue-500 text-white"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === noOfPages}
          className="px-2 sm:px-4 py-2 text-sm sm:text-base bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
