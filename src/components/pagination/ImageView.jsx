import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ImageView = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    fetch(`https://dummyjson.com/users?limit=200/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Image not found");
        return res.json();
      })
      .then((json) => {
        setProduct(json);
      })
      .catch((err) => {
        setError(err.message || "Unable to load image");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="text-center py-10">Loading image...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-600">
        <p>{error}</p>
        <Link to="/" className="text-blue-600 underline">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">
        ← Back to product list
      </Link>
      <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm">
        <img
          src={product.image}
          alt={product.firstname}
          className="w-full h-112.5 object-cover"
        />
        <div className="p-4">
          <h1 className="text-2xl font-semibold mb-2">{product.firstname}</h1>
          <p className="text-gray-600 mb-2">{product.email}</p>
          <p className="text-lg font-medium text-green-700 mb-4">
            ${product.gender}
          </p>
          <p className="text-gray-700">{product.phone}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageView;
