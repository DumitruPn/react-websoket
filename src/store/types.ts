export enum UserRoles {
  Developer = "Developer",
  Designer = "Designer",
  Manager = "Manager",
  Other = "Other",
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRoles;
  department: string;
}

export interface UsersSlice {
  users: User[];
  upsertUser: (u: User) => void;
  setAll: (list: User[]) => void;
}

export type SocketStatus = "connected" | "disconnected" | "reconnecting";

export interface SocketSlice {
  connectionStatus: SocketStatus;
  lastConnectedAt?: number;
  setConnectionStatus: (connectionStatus: SocketStatus) => void;
}

export type AppStore = UsersSlice & SocketSlice;
