import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input, message } from "antd";
import type { ILoginForm } from "../../../types/login";
import { useAuthentication } from "../../../lib/authentication";
import { useDispatch } from "react-redux";
import { setToken } from "../../../store/authentication";

interface LoginProps {
  onLogin?: (token: string) => void;
}

function Login({ onLogin }: LoginProps) {
  const { postLogin } = useAuthentication();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: ILoginForm) => {
    try {
      setLoading(true);
      const data: any = await postLogin({ phone: values.phone, password: values.password });

      dispatch(setToken(data.accessToken));
      onLogin?.(data.accessToken);

      message.success("Login berhasil!");
      navigate("/", { replace: true });
    } catch (error: any) {
      message.error(error.response?.data?.message || error.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl">
        <h2 className="text-xl lg:text-2xl !font-bold text-center text-gray-800 mb-6">Login</h2>

        <Form
          name="login"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Please input your phone!" }]}
          >
            <Input placeholder="Enter your phone" />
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
              onClick={() => navigate("/registration")}
              className="text-blue-500 hover:underline"
            >
              Registration
            </Button>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all"
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Login;
