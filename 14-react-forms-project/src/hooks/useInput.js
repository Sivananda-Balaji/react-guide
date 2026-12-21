import { useState } from "react";

const useInput = (defaultValue, validateFn) => {
  const [inputValue, setInputValue] = useState(defaultValue);
  const [didEdit, setDidEdit] = useState(false);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
    setDidEdit(false);
  };
  const handleBlur = (identifier) => {
    setDidEdit((prev) => ({ ...prev, [identifier]: true }));
  };
  const isInputValid = validateFn(inputValue);
  return {
    inputValue,
    handleInputChange,
    handleBlur,
    hasError: didEdit && !isInputValid,
  };
};

export default useInput;
