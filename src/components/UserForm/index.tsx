import { useState } from "react";
import { Button, Form, Input, Select } from "antd";
import { validateUser } from "@/utils/validation";
import { User, UserRoles } from "@/store/types";

type Props = {
  onSubmit: (data: User) => void;
};

const UserForm = ({ onSubmit }: Props) => {
  const [form] = Form.useForm<User>();
  const [submitting, setSubmitting] = useState(false);

  const handleFinish = (values: User) => {
    const errors = validateUser(values);

    if (Object.keys(errors).length) {
      form.setFields(
        Object.entries(errors).map(([name, msg]) => ({
          name: [name as keyof User],
          errors: [msg as string],
        })),
      );
      return;
    }
    setSubmitting(true);
    try {
      onSubmit(values);
      form.resetFields();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <Form
        layout="vertical"
        form={form}
        onFinish={handleFinish}
        requiredMark
        initialValues={{ role: "Developer" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item<User>
            name="fullName"
            label="Full Name"
            rules={[
              { required: true, message: "Full name is required." },
              { min: 2, message: "Minimum 2 characters." },
              { pattern: /^[A-Za-z ]+$/, message: "Only letters and spaces." },
            ]}
          >
            <Input placeholder="Jane Doe" />
          </Form.Item>

          <Form.Item<User>
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required." },
              { type: "email", message: "Enter a valid email." },
            ]}
          >
            <Input placeholder="jane@example.com" inputMode="email" />
          </Form.Item>

          <Form.Item<User>
            name="role"
            label="Role"
            rules={[{ required: true, message: "Role is required." }]}
          >
            <Select
              options={Object.values(UserRoles).map((r) => ({
                value: r,
                label: r,
              }))}
            />
          </Form.Item>

          <Form.Item<User>
            name="department"
            label="Department"
            tooltip="Optional"
            rules={[{ max: 50, message: "Max 50 characters." }]}
          >
            <Input placeholder="Engineering" />
          </Form.Item>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button onClick={() => form.resetFields()}>Reset</Button>
          <Button type="primary" htmlType="submit" loading={submitting}>
            Create user
          </Button>
        </div>
      </Form>
    </div>
  );
};

export { UserForm };
