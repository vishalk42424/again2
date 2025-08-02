import React from "react";
import { useRef, useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text) => {
    toast("Copied", {
      autoClose: 1000,
      draggable: true,
      theme: "light",
      pauseOnHover: true,
      closeOnClick: true,
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    passwordRef.current.type = "text";
    console.log(ref.current.src);
    if (ref.current.src.includes("icons/hide (2).png")) {
      ref.current.src = "icons/eye (3).png";
      passwordRef.current.type = "password";
    } else {
      passwordRef.current.type = "text";
      ref.current.src = "icons/hide (2).png";
    }
  };

  const savePassword = () => {
    if(form.site.length >3 && form.username.length >3 && form.password.length >3) {
   
      setPasswordArray([...passwordArray, {...form, id: uuidv4()}]);
      localStorage.setItem("password", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
      console.log(...passwordArray, form);
      setform({ site: "", username: "", password: "" })
      toast("Password Saved", {
        autoClose: 1000,
        draggable: true,
        theme: "light",
        pauseOnHover: true,
        closeOnClick: true,
      });
    }
    else {
         toast("Error: Password not Saved");
    }
  }
  

  const deletePassword = (id)=> {
   console.log("Deleting Password with id ", id)
   let c = confirm("Do you want to Delete?")
   if(c) {

     setPasswordArray(passwordArray.filter(item=>item.id!==id))
     localStorage.setItem("password",JSON.stringify(passwordArray.filter(item=>item.id!==id)))
    };
     toast("Password Deleted", {
      autoClose: 1000,
      draggable: true,
      theme: "light",
      pauseOnHover: true,
      closeOnClick: true,
    });
  }

  const editPassword = (id)=> {
   console.log("editing Password with id ", id)
   setform(passwordArray.filter(i=>i.id===id)[0])
   setPasswordArray(passwordArray.filter(item=>item.id!==id))
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer autoClose={1000} />

      <div className="absolute inset-0 z-[-2] h-full w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

      <div className=" p-3 md:px-18 py-16 md:mycontainer min-h-[89vh]">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700"> &lt; </span>
          <span className="text-gray-200">Pass</span>
          <span className="text-green-500">/OP &gt; </span>
        </h1>
        <p className="text-gray-400 text-lg text-center">
          Your own Password Manager
        </p>

        <div className="text-white flex flex-col p-4 gap-8 items-center py-10 md:py-5">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-700 w-full px-4 "
            type="text"
            name="site"
            id="site"
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-700 w-full px-4"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-700 w-full px-4"
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute right-[1px] cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1 invert"
                  width={26}
                  src="icons/eye (3).png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center items-center border-black bg-gray-950 hover rounded-full px-3 py-2 w-fit hover:font-semibold transition-all hover:bg-gray-800 ring-1 ring-green-700"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
              colors="primary:#109121"
            ></lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords">
          <h2 className="text-gray-400 text-center font-bol py-2">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-gray-600 text-2xl font-bold text-center my-9">
              {" "}
              No Save Passwords
            </div>
          )}
          {passwordArray.length != 0 && (
<div className="max-h-63 overflow-auto custom-scrollbar md:max-h-75">
            <table className="table-auto w-full overflow-hidden mb-8">
              <thead className="bg-green-700 text-black">
                <tr>
                  <th className="py-1">Site</th>
                  <th className="py-1">Username</th>
                  <th className="py-1">Password</th>
                  <th className="py-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index} className="text-amber-50">
                      <td className="py-2 border border-gray-500 text-center w-32">
                        <div className="flex items-center justify-center">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>

                          <div
                            className="lordiconcopy cursor-pointer"
                            onClick={() => {
                              copyText(item.site);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "20px",
                                height: "20px",
                                margin: "2px",
                              }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="click"
                              colors="primary:#b4b4b4"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 border border-gray-500 text-center w-32">
                        <div className="flex items-center justify-center">
                          {item.username}
                          <div
                            className="lordiconcopy cursor-pointer"
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "20px",
                                height: "20px",
                                margin: "2px",
                              }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="click"
                              colors="primary:#b4b4b4"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 border border-gray-500 text-center w-32">
                        <div className="flex items-center justify-center">
                          {item.password}
                          <div
                            className="lordiconcopy cursor-pointer"
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            <lord-icon
                              style={{
                                width: "20px",
                                height: "20px",
                                margin: "2px",
                              }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="click"
                              colors="primary:#b4b4b4"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 border border-gray-500 text-center w-32">
                        <span className="cursor-pointer mx-2" onClick={()=>{editPassword(item.id)}}>                   
                          <lord-icon
                          src="https://cdn.lordicon.com/iubtdgvu.json"
                          trigger="click"
                          stroke = "bold"
                          colors="primary:#30e849,secondary:#0a5c15"
                          style = {{width: "24px"}}
                        ></lord-icon>
                        </span>
                        <span className="cursor-pointer" onClick={()=>{deletePassword(item.id)}}>
                        <lord-icon
                          src="https://cdn.lordicon.com/tftntjtg.json"
                          trigger="click"
                          stroke = "bold"

                          colors="primary:#30e849,secondary:#0a5c15"
                          style = {{width: "24px"}}
                        ></lord-icon>                        
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
