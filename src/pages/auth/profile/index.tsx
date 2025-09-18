import { Form, Image, Input } from "antd"
import LayoutAdmin from "../../../components/layoutAdmin"
import { useSelector } from "react-redux"
import type { RootState } from "../../../store"
import { useEffect } from "react"

function Profile() {
  const [form] = Form.useForm()
  const user = useSelector((state: RootState) => state.authStore.user)

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        code: user.code,
        name: user.name,
        phone: user.phone,
        email: user.email,
        roleCode: user.roleCode,
        roleName: user.roleName,
      })
    }
  }, [user, form])

  return (
    <LayoutAdmin>
      <div className="space-y-9">
        <div className="bg-linear-to-r from-purple-50 via-indigo-50 to-blue-50 rounded-xl w-full p-10 py-10 md:py-20">
          <div className="space-y-6 md:flex items-center gap-14 rounded-full">
            <div className="flex justify-center">
                <Image
                src={user?.profileImage}
                className="rounded-full !w-[100px] md:!w-[150px] h-auto"
                />
            </div>
            <div className="flex justify-center">
                <div className="space-y-3">
                    <div className="text-center md:text-start text-xl md:text-3xl font-bold">{user?.name}</div>
                    <div className="text-center md:text-start text-lg font-medium text-gray-500">{user?.roleName}</div>
                </div>
            </div>
          </div>
        </div>

        <div>
            <h1 className="text-xl font-semibold border-t border-t-gray-200 pt-6 pb-3">Profile Detail</h1>
            <Form
                form={form}
                layout="vertical"
                className="grid grid-cols-1 md:grid-cols-2 md:gap-6"
            >
                <Form.Item label="Code" name="code">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
                <Form.Item label="Name" name="name">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
                <Form.Item label="Phone" name="phone">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
                <Form.Item label="Email" name="email">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
                <Form.Item label="Role Code" name="roleCode">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
                <Form.Item label="Role Name" name="roleName">
                    <Input disabled className="!h-12 !rounded-full !text-gray-800 !font-medium" />
                </Form.Item>
            </Form>
        </div>
      </div>
    </LayoutAdmin>
  )
}

export default Profile
