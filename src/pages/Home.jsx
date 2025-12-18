import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [Data, setData] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=12")
      .then((res) => res.json())
      .then((data) => {
        setData(data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching API:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Users</h1>

      {loading && (
        <h2 className="text-xl text-center text-gray-600">Loading...</h2>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Data.map((user, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition text-center"
          >
            <img
              src={user.picture.large}
              alt="user"
              className="h-40 w-40 mx-auto rounded-full object-cover mb-3 "
            />

            <h3 className="font-semibold text-lg">
              {user.name.first} {user.name.last}
            </h3>

            <p className="text-gray-600 text-sm mt-1 break-all">{user.email}</p>

            <p className="text-yellow-600 font-medium mt-1">
              {user.location.city}, {user.location.country}
            </p>

            <div className="mt-4">
              <Link to="/user" state={{ user }}>
                <button className="w-full px-4 py-2 bg-black text-white rounded-lg hover:bg-blue-700 transition">
                  View Profile
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
