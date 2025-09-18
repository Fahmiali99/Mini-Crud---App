import { useState } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { useAuthentication } from "../../lib/authentication";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

interface ForgotPasswordForm {
  currentPassword: string;
  newPassword: string;
  newPasswordConfirmation: string;
}

interface ForgotPasswordProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

function ForgotPassword({ open, setOpen }: ForgotPasswordProps) {
  const { postForgotPassword } = useAuthentication();
  const [form] = Form.useForm<ForgotPasswordForm>();
  const [loading, setLoading] = useState(false);
  const token = useSelector(
    (state: RootState) => state.authStore.user?.accessToken
  );

  const onFinish = async (values: ForgotPasswordForm) => {
    if (values.newPassword !== values.newPasswordConfirmation) {
      message.error("New password and confirmation is not same!");
      return;
    }

    try {
      setLoading(true);
      await postForgotPassword(token || "", {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        newPasswordConfirmation: values.newPasswordConfirmation,
      });
      message.success("Password changed successfully!");
      setOpen(false);
      form.resetFields();
    } catch (error: any) {
      message.error(error.response?.data?.message || error.message || "Password change failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    form.resetFields();
  };

  return (
    <Modal
      title="Forgot Password"
      open={open}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={() => form.submit()}
        >
          Change Password
        </Button>,
      ]}
      centered
    >
      <Form
        form={form}
        name="forgot-password"
        layout="vertical"
        onFinish={onFinish}
      >
        <Form.Item
          label="Current Password"
          name="currentPassword"
          rules={[
            { required: true, message: "Please input your current password!" },
          ]}
        >
          <Input.Password placeholder="Enter current password" />
        </Form.Item>

        <Form.Item
          label="New Password"
          name="newPassword"
          rules={[
            { required: true, message: "Please input your new password!" },
          ]}
        >
          <Input.Password placeholder="Example: @Password1" />
        </Form.Item>

        <Form.Item
          label="Confirm New Password"
          name="newPasswordConfirmation"
          rules={[
            { required: true, message: "Please confirm your new password!" },
          ]}
        >
          <Input.Password placeholder="Confirm new password" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ForgotPassword;
