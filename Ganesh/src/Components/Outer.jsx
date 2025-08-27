import { useState } from "react";
import Overlay from "./Overlay";
import "./Outer.css";

export default function Outer() {
  const [show, setShow] = useState(false);

  return (
    <div className="outer-wrapper">
      <div className="main-ctn"></div>
      <button className="circle-btn" onClick={() => setShow(true)}>
        🎉 Click here.. 🎉
      </button>
      {show && <Overlay onClose={() => setShow(false)} />}
    </div>
  );
}
