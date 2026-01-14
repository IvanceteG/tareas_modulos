// components/ErrorMessage.tsx
import React from "react";

interface ErrorMessageProps {
  message: string;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, className }) => {
  return (
    <div className={`bg-red-100 text-red-700 p-3 rounded-md ${className || ""}`}>
      {message}
    </div>
  );
};

export default ErrorMessage;
