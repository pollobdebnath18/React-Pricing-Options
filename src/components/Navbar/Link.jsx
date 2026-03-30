import React from "react";

const Link = ({ route }) => {
  // console.log(route);
  const {name, path} = route;
  return (
    <div>
      <li className="mx-4 md:mr-10 hover:bg-red-500 md:hover:bg-transparent">
        <a href={path}>{name}</a>
      </li>
    </div>
  );
};

export default Link;
