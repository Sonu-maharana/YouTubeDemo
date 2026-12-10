import React from "react";
import ReactDom from "react-dom/client";
import "./main.css"
import Navbar from "./Components/Navbar";
import Products from "./Components/Products";
import App from "./Components/App";

ReactDom.createRoot(document.getElementById("root")).render(<App />)