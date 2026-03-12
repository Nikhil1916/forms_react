import React from "react";
import Input from "./Input";
import { isNotEmpty, isEmail } from "../util/validation";

export default function Login() {
  // const [email, setEmail] = React.useState('');
  // const [password, setPassword] = React.useState('');
  const [enteredValues, setEnteredValues] = React.useState({
    email: "",
    password: "",
  });

  const [touchedValues, setTouchedValues] = React.useState({
    email: false,
    password: false,
  });
  const emailIsInvalid =
    touchedValues?.email && !isEmail(enteredValues?.email) && !isNotEmpty(enteredValues?.email);
  const passwordIsInvalid = touchedValues?.password && !isNotEmpty(enteredValues?.password);
  const handleInputChange = (event) => {
    console.log(event.target.name);
    const { name, value } = event.target;
    setEnteredValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    // rest to false when user starts typing again
    setTouchedValues((prevValues) => ({
      ...prevValues,
      [name]: false,
    }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouchedValues((prevValues) => {
      return {
        ...prevValues,
        [name]: true,
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouchedValues({
      email: true,
      password: true, 
    })
    console.log(enteredValues.email, enteredValues.password);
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
          onBlur={handleBlur}
          value={enteredValues.email}
          name="email"
          onChange={(e) => handleInputChange(e)}
        />

        <Input
          label={"Password"}
          id={"password"}
          type={"password"}
          name="password"
          value={enteredValues.password}
          onChange={(e) => handleInputChange(e)}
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
