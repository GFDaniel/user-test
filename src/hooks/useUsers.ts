import { useEffect, useState } from "react";

// User data structure from API
export interface ApiUser {
  id: number;
  name: string;
  email: string;
  username: string;
}

// Custom hook to fetch and filter users
export const useUsers = () => {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [filtered, setFiltered] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch users on mount
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
        setLoading(false);
      });
  }, []);

  // Filter users by name (case-insensitive)
  const filterByName = (text: string) => {
    const lower = text.toLowerCase();
    setFiltered(users.filter((u) => u.name.toLowerCase().includes(lower)));
  };

  return { users: filtered, loading, filterByName };
};
