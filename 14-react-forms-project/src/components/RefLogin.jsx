import { useRef, useState } from "react";

export default function RefLogin() {
  const [isEmailInvalid, setIsEmailInvalid] = useState(false);
  const emailRef = useRef();
  const passwordRef = useRef();
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const userEmail = emailRef.current.value;
    const userPassword = passwordRef.current.value;
    console.log("Ref Version", userEmail, userPassword);
    const emailInvalid = !userEmail.includes("@");
    if (emailInvalid) {
      setIsEmailInvalid(true);
      return;
    }
    setIsEmailInvalid(false);
  };
  return (
    <form onSubmit={handleFormSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={emailRef} />
          <div className="control-error">
            {isEmailInvalid && <p>Please Enter a valid email address</p>}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            ref={passwordRef}
          />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
