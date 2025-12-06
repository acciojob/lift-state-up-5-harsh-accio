import React, { useState } from "react";

function Login({ isLoggedIn, setIsLoggedIn }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim() !== "") {
      // ✅ Updating parent state from child
      setIsLoggedIn(true);
    }
  };

  return (
    <div>
      {!isLoggedIn && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}

export default Login;
