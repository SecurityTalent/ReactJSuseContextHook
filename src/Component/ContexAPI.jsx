import { useContext } from "react";
import ThemeContext from "./ThemeContex";

const ContexAPI = () => {
  return useContext(ThemeContext);
};

export default ContexAPI;
