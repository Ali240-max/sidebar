import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  const [collapse, setCollapse] = useState(true);

  return (
    <div className="">
      <Sidebar setCollapse={setCollapse} collapse={collapse} />
      <Navbar setCollapse={setCollapse} />
    </div>
  );
}

export default App;
