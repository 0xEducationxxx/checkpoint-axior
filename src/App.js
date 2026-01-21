import React from "react";
import "./App.css";
import UserList from "./UserList";

export default function App() {
  return (
    <div className="app">
      <div className="container">
        <header className="hero">
          <div>
            <h1 className="title">Users Directory</h1>
            <p className="subtitle">
              Fetch users from JSONPlaceholder with Axios + useEffect + useState.
            </p>
          </div>
          <div className="pill">
            <span className="dot" />
            Axios • Hooks • API
          </div>
        </header>

        <UserList />
      </div>
    </div>
  );
}
