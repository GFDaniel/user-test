// Layout options for UserCard display
export type UserCardLayout = "compact" | "full";

// Props interface for UserCard component
export interface UserCardProps {
  name: string;
  role: string;
  status: string;
  avatarUrl: string;
  layout?: UserCardLayout;
}
