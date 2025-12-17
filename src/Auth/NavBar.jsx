import React from "react";
import { useContext } from "react";
import { AuthContext } from "./AuthContex";

const NavBar = () => {
  const { isLogin, login, logout } = useContext(AuthContext);

  return (
    <>
      {isLogin ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </>
  );
};

export default NavBar;
