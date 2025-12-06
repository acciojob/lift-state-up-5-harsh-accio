
import React from "react";
import './../styles/App.css';

import  { useState } from "react";
import Login from "./Login";

function App() {
  // ✅ Parent State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>Parent Component</h2>

      {isLoggedIn ? (
        <p> User is Logged In</p>
      ) : (
        <p> User is Not Logged In</p>
      )}

      {/* ✅ Passing state & updater to child */}
      <Login isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </div>
  );
}

export default App;

