import { v4 as uuid } from "uuid";
import { useCallback, useEffect, useRef } from "react";
import { EmitQueue } from "@/utils/backoffQueue";
import { socket } from "@/services/socket/socketClient";
import { useAppStore } from "@/store/store";
import { User } from "@/store/types";
import { SOCKET_EVENTS } from "@/services/socket/events";

const useSocket = () => {
  const { upsertUser, setAll, setConnectionStatus } = useAppStore();

  const queueRef = useRef(new EmitQueue());

  useEffect(() => {
    const onConnect = () => {
      setConnectionStatus("connected");
      socket.emit(SOCKET_EVENTS.EMIT_REQUEST_SYNC, {});
      queueRef.current.flush();
    };

    const onDisconnect = () => {
      setConnectionStatus("disconnected");
    };

    const onReconnecting = () => {
      setConnectionStatus("reconnecting");
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.io.on("reconnect_attempt", onReconnecting);
    socket.io.on("reconnect", onConnect);
    socket.io.on("reconnect_error", onReconnecting);
    socket.io.on("reconnect_failed", onDisconnect);

    socket.on(SOCKET_EVENTS.ON_ADDED, (user: Omit<User, "id">) => {
      upsertUser({ ...user, id: uuid() });
    });

    socket.on(SOCKET_EVENTS.ON_SYNC, (users: Omit<User, "id">[]) => {
      const withIds = users.map((u) => ({ ...u, id: uuid() }));
      setAll(withIds);
    });

    socket.emit(SOCKET_EVENTS.EMIT_REQUEST_SYNC, {});

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.io.off("reconnect_attempt", onReconnecting);
      socket.io.off("reconnect", onConnect);
      socket.io.off("reconnect_error", onReconnecting);
      socket.io.off("reconnect_failed", onDisconnect);
      socket.off(SOCKET_EVENTS.ON_ADDED);
      socket.off(SOCKET_EVENTS.ON_SYNC);
    };
  }, [setAll, setConnectionStatus, upsertUser]);

  const emitAddUser = useCallback((user: User) => {
    if (socket.connected) {
      socket.emit(SOCKET_EVENTS.EMIT_ADD, user);
    } else {
      queueRef.current.enqueue(() => socket.emit(SOCKET_EVENTS.EMIT_ADD, user));
    }
  }, []);

  return { emitAddUser };
};

export { useSocket };
