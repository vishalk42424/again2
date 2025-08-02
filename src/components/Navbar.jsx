import React from "react";

const Navbar = () => {
  return (
    <nav className="text-gray-400 justify-between items-center px-4 h-14 ">
      <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
        <div className="logo font-bold text-2xl">
          <span className="text-green-600"> &lt; </span>
          <span className="text-gray-200">Pass</span>
          <span className="text-green-600">/OP &gt; </span>
        </div>
        <ul>
          {/* <li className="flex gap-4">
            <a className="hover:font-bold transition-all">
              Home
            </a>
            <a className="hover:font-bold transition-all" href="/">
              About
            </a>
            <a className="hover:font-bold transition-all" href="/">
              Contact
            </a>
          </li> */}
        </ul>

        <button className="flex items-center gap-2">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="invert w-9 cursor-pointer hover:w-10 transition-all rounded-4xl ring-1 ring-pink-700"
              src="/icons/github.svg"
              alt=""
            />
          </a>

          {/* <span className="font-bold" >GitHub</span> */}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

<img src="image.png" alt="GitHub Repo" />;
