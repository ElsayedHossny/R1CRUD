import React from "react";

export default function About({ sayed }) {
  return (
    <button
      onClick={() => {
        sayed("mohammed");
      }}
      className="btn btn-danger"
    >
      click
    </button>
  );
}
