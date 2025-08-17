import { useMemo, useState } from "react";
import { Avatar, Input, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { initialsFromName } from "@/utils/initials";
import type { User } from "@/store/types";
import { useAppStore } from "@/store/store";

const UserTable = () => {
  const { users } = useAppStore();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.fullName, u.email, u.role, u.department]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [query, users]);

  const columns: ColumnsType<User> = useMemo(
    () => [
      {
        title: "",
        dataIndex: "fullName",
        key: "fullNameAvatar",
        render: (_val, record) => (
          <Avatar>{initialsFromName(record.fullName)}</Avatar>
        ),
      },
      {
        title: "Full Name",
        dataIndex: "fullName",
        key: "fullName",
        render: (_val, record) => (
          <span className="font-medium">{record.fullName}</span>
        ),
      },
      {
        title: "Email",
        dataIndex: "email",
        key: "email",
        render: (_val, record) => (
          <span className="text-xs text-neutral-500">{record.email}</span>
        ),
      },
      {
        title: "Role",
        dataIndex: "role",
        key: "role",
        render: (r) => <Tag>{r}</Tag>,
      },
      { title: "Department", dataIndex: "department", key: "department" },
    ],
    [],
  );

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Users</h2>
        <Input.Search
          placeholder="Search name, email, role, department"
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-md"
          allowClear
        />
      </div>
      <Table
        rowKey={(r) => r.id}
        scroll={{ x: true, y: "70dvh" }}
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 8, showSizeChanger: true }}
      />
    </div>
  );
};

export { UserTable };
