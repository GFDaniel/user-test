import React, { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { UserCard } from "../components/UserCard/UserCard";

// Main page component to display and filter users
export const Users: React.FC = () => {
  const { users, loading, filterByName } = useUsers();
  const [query, setQuery] = useState("");

  // Show loading state while fetching
  if (loading) return <p>Loading...</p>;

  // Handle input change and filter users
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    filterByName(value);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Users</h1>

      {/* Search input for filtering */}
      <input
        placeholder="Filter by name…"
        value={query}
        onChange={handleChange}
        style={{ padding: 8, marginBottom: 20, width: "100%", maxWidth: 400 }}
      />

      {/* User cards grid */}
      <div style={{ display: "grid", gap: 16 }}>
        {users.map((u) => (
          <UserCard
            key={u.id}
            name={u.name}
            role={u.username}
            status="Active"
            avatarUrl={`https://api.dicebear.com/7.x/micah/svg?seed=${u.username}`}
            layout="full"
          />
        ))}
      </div>
    </div>
  );
};
