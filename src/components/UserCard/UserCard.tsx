import React from "react";
import "./UserCard.css";
import type { UserCardProps } from "./UserCard.types";

// Reusable user card component with compact and full layouts
export const UserCard: React.FC<UserCardProps> = ({
  name,
  role,
  status,
  avatarUrl,
  layout = "compact",
}) => {
  return (
    <div className={`user-card ${layout}`}>
      <img src={avatarUrl} alt={name} className="avatar" />

      <div className="info">
        <h3>{name}</h3>
        {/* Show role and status only in full layout */}
        {layout === "full" && (
          <>
            <p className="role">{role}</p>
            <p className={`status ${status.toLowerCase()}`}>{status}</p>
          </>
        )}
      </div>
    </div>
  );
};
