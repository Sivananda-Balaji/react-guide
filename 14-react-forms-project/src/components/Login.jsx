import { useState } from "react";
import Input from "./Input";
import { hasMinLength, isEmail, isNotEmpty } from "../util/validation";
import useInput from "../hooks/useInput";

export default function Login() {
  const {
    inputValue: userEmail,
    handleInputChange: handleEmailChange,
    handleBlur: handleEmailBlur,
    hasError: hasEmailError,
  } = useInput("", (value) => isEmail(value));
  const {
    inputValue: userPassword,
    handleInputChange: handlePasswordChange,
    handleBlur: handlePasswordBlur,
    hasError: hasPasswordError,
  } = useInput("", (value) => hasMinLength(value, 6));

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (hasEmailError || hasPasswordError) {
      return;
    }
    console.log(userEmail, userPassword);
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label="Email"
          id="email"
          type="email"
          name="email"
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          value={userEmail}
          error={hasEmailError ? "Please enter a valid email address." : ""}
        />

        <Input
          label="password"
          id="password"
          type="password"
          name="password"
          onChange={handlePasswordChange}
          onBlur={handlePasswordBlur}
          value={userPassword}
          error={hasPasswordError ? "please enter valid password." : ""}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
