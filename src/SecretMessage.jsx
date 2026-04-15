import { useState } from "react";

function SecretMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <input type="checkbox" onChange={(e) => setShow(e.target.checked)} />
      {show && <p>This is a secret message</p>}
    </div>
  );
}

export default SecretMessage;