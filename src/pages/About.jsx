import { useLocation } from "react-router-dom";

const About = () => {
  const { state } = useLocation();
  const user = state?.user;

  if (!user) {
    return <h2 className="text-center mt-10">No User Data Found</h2>;
  }

  return (
    <div className="p-6 text-center">
      <img
        src={user.picture.large}
        className="w-40 h-40 mx-auto rounded-full border border-black"
        alt=""
      />
      <h1 className="text-2xl font-bold mt-4">
        {user.name.first} {user.name.last}
      </h1>
      <p>{user.email}</p>
      <p>
        {user.location.city}, {user.location.country}
      </p>
    </div>
  );
};

export default About;
