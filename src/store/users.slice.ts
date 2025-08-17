import { StateCreator } from "zustand";
import { AppStore, UsersSlice } from "@/store/types";

export const createUsersSlice: StateCreator<AppStore, [], [], UsersSlice> = (
  set,
) => ({
  users: [],
  upsertUser: (user) => set((state) => ({ users: [user, ...state.users] })),
  setAll: (list) => set({ users: list }),
});
