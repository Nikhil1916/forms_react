import React from "react";

export default function RefLogin() {


  const emailRef = React.useRef('');
  const passwordRef = React.useRef('');
  const [invalidProps, setInvalidProps] = React.useState({
    email: false,
    password: false 
  });

  const handleSubmit = (event) => {
    // event.preventDefault();
    // alert('Login successful!');
    event.preventDefault();
    console.log(emailRef.current, passwordRef.current);
    console.log("Login successful!", emailRef.current.value.includes("@"));
    let isInvalid = false;
    if(!emailRef.current.value.includes("@")) {
        isInvalid = true;
        setInvalidProps((prev) => {
            return {
                ...prev,
                email: true
            }
    })
    } 
    if(passwordRef.current.value.length < 6) {
        isInvalid = true;
        setInvalidProps((prev) => {
            return {       
            ...prev, 
            password: true
        }
       })
    }

    if(!isInvalid) { 
        
    setInvalidProps({
        email: false,
        password: false
    })
    }
  }
console.log(invalidProps)
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={emailRef} required />
          <div className="control-error">
            {invalidProps.email && "Please enter a valid email address."}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" ref={passwordRef} />
          <div className="control-error">
            {invalidProps.password && "Password must be at least 6 characters long."}
          </div>
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
