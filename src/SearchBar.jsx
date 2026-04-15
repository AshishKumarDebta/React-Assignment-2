import { useState } from "react";

function SearchBar() {
  const [text, setText] = useState("");

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
      <p>{text.toUpperCase()}</p>
    </div>
  );
}

export default SearchBar;