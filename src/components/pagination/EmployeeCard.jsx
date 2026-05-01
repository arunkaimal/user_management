import { Link } from "react-router-dom";
import { memo } from "react";

const EmployeeCard = memo(({ employee }) => {
  const { id, firstName, lastName, email, gender, phone, image } = employee;

  return (
    <tr className="hover:bg-gray-50">
      <td className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
        {firstName}
      </td>
      <td className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
        {email}
      </td>
      <td className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
        {gender}
      </td>
      <td className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
        {phone}
      </td>
      <td className="border border-gray-300 px-2 sm:px-4 py-2 text-sm sm:text-base">
        <Link to={`/image/${id}`}>
          <img
            src={image}
            alt={`${firstName} ${lastName}`}
            loading="lazy"
            className="w-16 h-16 object-cover"
          />
        </Link>
      </td>
    </tr>
  );
});

export default EmployeeCard;
