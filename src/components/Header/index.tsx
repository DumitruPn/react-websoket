import { Tag } from "antd";
import { useAppStore } from "@/store/store";
import { memo } from "react";

const STATUS_META = {
  connected: { color: "green", label: "Connected" },
  reconnecting: { color: "gold", label: "Reconnecting…" },
  disconnected: { color: "red", label: "Disconnected" },
} as const;

const Header = memo(() => {
  const connectionStatus = useAppStore((s) => s.connectionStatus);
  const { color, label } = STATUS_META[connectionStatus];

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-sm text-neutral-600">Status:</span>
        <Tag color={color}>{label}</Tag>
      </div>
    </header>
  );
});

export { Header };
