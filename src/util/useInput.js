import { useState } from "react"

const useInput = (defaultValue, validationFunction) => {
    const [enteredValue, setEnteredValue] = useState(defaultValue);
    const [touched, setTouched] = useState(false);

    const handleValueChange = (event) => {
        setEnteredValue(event.target.value || "");
        setTouched(false);
    }


    const handleTouched = (event) => {
        setTouched(true);
    }

    const isInvalid = touched && !validationFunction(enteredValue);

    return {
        value: enteredValue,
        isInvalid,
        handleValueChange,
        handleTouched
    }
}

export default useInput;