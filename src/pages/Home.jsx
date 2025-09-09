import { Link } from "react-router-dom";

const Home = () => {
  // Dummy user IDs for navigation
  const users = [1, 2, 3, 4];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">User Directory</h2>
      <ul className="space-y-2">
        {users.map((id) => (
          <li key={id}>
            <Link to={`/user/${id}`} className="text-blue-500 underline">
              View Profile of User {id}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
