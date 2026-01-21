import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (isMounted) setListOfUser(res.data);
      } catch (e) {
        if (isMounted) setError("Failed to load users. Try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="stateBox">
        <div className="spinner" />
        <p className="muted">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stateBox">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <section className="panel">
      <div className="panelHead">
        <h2 className="h2">All Users</h2>
        <span className="count">{listOfUser.length} users</span>
      </div>

      <div className="grid">
        {listOfUser.map((u) => (
          <div className="card" key={u.id}>
            <div className="cardTop">
              <div className="avatar">{u.name?.slice(0, 1).toUpperCase()}</div>
              <div>
                <h3 className="name">{u.name}</h3>
                <p className="email">{u.email}</p>
              </div>
            </div>

            <div className="rows">
              <div className="row">
                <span className="k">Username</span>
                <span className="v">@{u.username}</span>
              </div>
              <div className="row">
                <span className="k">Phone</span>
                <span className="v">{u.phone}</span>
              </div>
              <div className="row">
                <span className="k">Company</span>
                <span className="v">{u.company?.name}</span>
              </div>
              <div className="row">
                <span className="k">Website</span>
                <a
                  className="link"
                  href={`https://${u.website}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {u.website}
                </a>
              </div>
              <div className="row">
                <span className="k">City</span>
                <span className="v">{u.address?.city}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
