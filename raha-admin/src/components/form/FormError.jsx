import React from "react";

const FormError = ({ errors = {}, name }) => {
  const message = errors?.[name]?.message;
  return message && <div className="text-xs text-red-700">{message}</div>;
};

export default FormError;
