import { createContext, useState } from "react";

export const Mystore = createContext();

export let Mystoreprovider = ({ children }) => {
  const [toggle, settoggle] = useState(false);
  const [islogin, setIslogin] = useState(
    JSON.parse(localStorage.getItem("islogin")) || false,
  );
  const [data, setdata] = useState(
    JSON.parse(localStorage.getItem("users")) || [],
  );
  const [index, setIndex] = useState(
    JSON.parse(localStorage.getItem("index")) || [],
  );
  return (
    <Mystore.Provider
      value={{
        toggle,
        settoggle,
        data,
        setdata,
        islogin,
        setIslogin,
        index,
        setIndex,
      }}
    >
      {children}
    </Mystore.Provider>
  );
};
