import React from "react";
import { useContext } from "react";
import { Mystore } from "../Mycontext";
import { useForm } from "react-hook-form";

const Login = () => {
  let { toggle, settoggle, data, setIslogin, setIndex, index } =
    useContext(Mystore);

  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onsubmit = (d) => {
    let find = data.find((elem) => elem.username === d.username);
    setIndex(find);
    localStorage.setItem("index", JSON.stringify(find));
    if (!find) {
      return alert("sry you enter wrong info");
    }
    setIslogin(true);
    localStorage.setItem("islogin", true);
    alert("you logged in");
  };
  return (
    <div className="border w-[25%] px-3 py-6 flex flex-col gap-5 rounded-lg bg-gray-300">
      <h1 className="self-center font-bold text-lg">login</h1>

      <form onSubmit={handleSubmit(onsubmit)} className="flex flex-col gap-6">
        <input
          {...register("username", { required: true })}
          className="bg-white p-2 rounded-md"
          type="text"
          placeholder="username"
        />
        {errors.username?.type && (
          <h1 className="text-black text-sm text-red-600 mt-[-15px]">
            *please enter username
          </h1>
        )}
        <input
          {...register("password", { required: true })}
          className="bg-white p-2 rounded-md"
          type="password"
          placeholder="password"
        />
        {errors.password?.type && (
          <h1 className="text-black text-sm text-red-600 mt-[-15px]">
            *please enter password
          </h1>
        )}
        <button className="bg-green-500 py-2 rounded text-xl">login</button>
      </form>
      <h1 className="self-center capitalize">
        don't have an account,
        <span
          onClick={() => {
            settoggle(false);
          }}
          className="text-red-500 cursor-pointer"
        >
          Register now
        </span>
      </h1>
    </div>
  );
};

export default Login;
