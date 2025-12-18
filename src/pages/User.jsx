import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const User = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state?.user;

  if (!data) {
    navigate("/");
    return null;
  }

  const shareMessage = encodeURIComponent(
    `User Details:
Name: ${data.name.first} ${data.name.last}
Gender: ${data.gender}
Email: ${data.email}
Location: ${data.location.city}, ${data.location.country}`
  );

  return (
    <div className="bg-gray-100 py-10 flex justify-center">
      <div className="bg-white shadow-xl p-6 rounded-xl w-fit">

        <Link
          to="/"
          className="text-white bg-black mb-4 inline-flex items-center gap-2 px-4 py-2 rounded"
        >
          ← Back
        </Link>

        <div className="flex flex-col md:flex-row gap-6 items-center">
          <img
            src={data.picture.large}
            alt="user"
            className="w-40 h-40 rounded-full border object-cover"
          />

          <div>
            <h1 className="text-3xl font-bold">
              {data.name.first} {data.name.last}
            </h1>

            <p className="text-gray-600 mt-3 break-all">{data.email}</p>

            <p className="mt-4 text-lg">
              {data.location.city}, {data.location.country}
            </p>

            <div className="mt-6 flex gap-4">
              <button className="px-6 py-2 bg-black text-white rounded-lg">
                Explore Now
              </button>

              <a
                href={`https://wa.me/?text=${shareMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-blue-500 text-white"
              >
                Share
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
