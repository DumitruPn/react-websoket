import { ConfigProvider, theme } from "antd";
import { Header, UserForm, UserTable } from "@/components";
import { useSocket } from "@/hooks/useSocket";

export default function App() {
  const { emitAddUser } = useSocket();

  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <main className="page space-y-4">
        <Header />
        <UserForm onSubmit={emitAddUser} />
        <UserTable />
      </main>
    </ConfigProvider>
  );
}
