import React from "react";

const Responsive = () => {
  return (
    <div className="flex flex-col paaji:flex-row 3xl:bg-red-400 item-center gap-10">
      <div className="h-40 w-40 rounded-2xl bg-neutral-300"></div>
      <div className="h-40 w-40 rounded-2xl bg-blue-300"></div>
      <div className="h-40 w-40 rounded-2xl bg-red-300"></div>
    </div>
  );
};

export default Responsive;
