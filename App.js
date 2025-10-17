import React from "react";
import Navbar from "./src/Components/Navbar";
import Home from "./src/Components/Home";
import Escola from "./src/Components/Escola";
import SobreMim from "./src/Components/Sobremim";
import Footer from "./src/Components/Footer"
import "./index.css";

 export default function App() {
return(
 <div className="font-sans">
     <Navbar />
     <Home />
     <Escola />
     <SobreMim  />
     <Footer />
</div>
  );
 }