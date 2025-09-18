import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input, message } from "antd";
import type { IRegistrationForm } from "../../../types/login";
import { useAuthentication } from "../../../lib/authentication";

interface RegistrationProps {
  onRegist?: (token: string) => void;
}

function Registration({ onRegist }: RegistrationProps) {
  const { postRegistration } = useAuthentication();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: IRegistrationForm) => {
    try {
      setLoading(true);
      const data: any = await postRegistration(values);

      if (data.responseCode) {
        onRegist?.(data.responseCode);
        message.success("Registration berhasil!");
        navigate("/login", { replace: true });
      }
    } catch (error: any) {
      message.error(
        error.response?.data?.message || error.message || "Registration gagal"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl">
        <h2 className="text-xl lg:text-2xl !font-bold text-center text-gray-800 mb-6">Create Account</h2>

        <Form
          name="registration"
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input your name!" }]}
          >
            <Input placeholder="Enter your name" />
          </Form.Item>

          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Please input your phone!" }]}
          >
            <Input placeholder="Enter your phone" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Address"
            name="address"
            rules={[{ required: true, message: "Please input your address!" }]}
          >
            <Input placeholder="Enter your address" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <div className="mb-4 text-right">
            <Button
              type="link"
              href="/login"
              className="text-blue-500 hover:underline"
            >
              Login
            </Button>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all"
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Registration;
