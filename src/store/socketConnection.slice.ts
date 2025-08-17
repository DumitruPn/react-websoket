import type { StateCreator } from "zustand";
import type { AppStore, SocketSlice } from "./types";

export const createSocketConnectionSlice: StateCreator<
  AppStore,
  [],
  [],
  SocketSlice
> = (set) => ({
  connectionStatus: "disconnected",
  lastConnectedAt: undefined,

  setConnectionStatus: (status) =>
    set((s) => ({
      connectionStatus: status,
      lastConnectedAt: status === "connected" ? Date.now() : s.lastConnectedAt,
    })),
});
