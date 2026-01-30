import React, { useContext } from "react";
import Signup from "./components/Signup";
import { Mystore } from "./Mycontext";
import Login from "./components/login";
import Home from "./components/HOme";
const App = () => {
  let { toggle, settoggle, islogin } = useContext(Mystore);

  return (
    <div className="h-screen w-screen p-3 flex items-center justify-center">
      {islogin ? <Home /> : <>{!toggle ? <Signup /> : <Login />}</>}
    </div>
  );
};

export default App;
