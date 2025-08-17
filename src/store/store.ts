import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createUsersSlice } from "./users.slice";
import { createSocketConnectionSlice } from "./socketConnection.slice";
import type { AppStore } from "./types";

export const useAppStore = create<AppStore>()(
  devtools(
    (...a) => ({
      ...createUsersSlice(...a),
      ...createSocketConnectionSlice(...a),
    }),
    { name: "app-store" },
  ),
);
