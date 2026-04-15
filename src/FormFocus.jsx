import { useRef, useEffect } from "react";

function FormFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <input ref={inputRef} placeholder="First Name"/>
      <input placeholder="Last Name"/>
    </div>
  );
}

export default FormFocus;