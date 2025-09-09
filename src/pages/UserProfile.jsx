import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="p-6 text-gray-600">Loading user data...</p>;
  if (error) return <p className="p-6 text-red-500">Error: User not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded-lg">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">
        {user.name}'s Profile
      </h2>
      <p className="text-gray-700"><span className="font-semibold">Username:</span> {user.username}</p>
      <p className="text-gray-700"><span className="font-semibold">Email:</span> {user.email}</p>
      <p className="text-gray-700"><span className="font-semibold">Phone:</span> {user.phone}</p>
      <p className="text-gray-700"><span className="font-semibold">Website:</span> {user.website}</p>
      <p className="text-gray-700 mt-4"><span className="font-semibold">Company:</span> {user.company.name}</p>
      <p className="text-gray-700"><span className="font-semibold">Address:</span> {user.address.street}, {user.address.city}</p>
    </div>
  );
};

export default UserProfile;
