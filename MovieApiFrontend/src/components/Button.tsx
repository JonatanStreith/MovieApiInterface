import React from 'react';

const Button = ({ label, onClick }) => {
  return (
    <button className="w-auto button rounded-xl border border-slate-200 shadow-sm px-2" onClick={() => onClick()}>
      {label}
    </button>
  );
};

export default Button;