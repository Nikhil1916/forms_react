import React from "react";
import Input from "./Input";
import { isNotEmpty, isEmail } from "../util/validation";
import useInput from "../util/useInput";

export default function Login() {
 
  const {enteredValue:email, isInvalid:emailIsInvalid, handleValueChange:handleEmailChange, handleTouched:handleEmailBlur} = useInput("", (v)=>{
    // console.log(v, isNotEmpty(v), isEmail(v))
    return isNotEmpty(v) && isEmail(v) ;
  });

    const {enteredValue:password, isInvalid:passwordIsInvalid, handleValueChange:handlePasswordChange, handleTouched:handlePasswordBlur} = useInput("", (v)=>{
    return isNotEmpty(v);
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(email, password);
    console.log("Login successful!");
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label={"Email"}
          id={"email"}
          error={
            emailIsInvalid ? "Please enter a valid email address." : undefined
          }
          onBlur={handleEmailBlur}
          value={email}
          name="email"
          onChange={handleEmailChange}
        />

        <Input
          label={"Password"}
          id={"password"}
          type={"password"}
          name="password"
          value={password}
          onChange={handlePasswordChange}
          onBlur={handlePasswordBlur}
          error={passwordIsInvalid && "Password is empty"}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
