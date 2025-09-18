import { Form, Input, Modal, Select, message } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDataSource } from '../../lib/data-source';
import { useCustomer } from '../../lib/customer';
import type { RootState } from '../../store';
import type { CustomerFormType } from '../../types/customer';

const { Option } = Select;

function FormCustomer({ open, setOpen }: any) {
    const dataSource = useDataSource();
    const { saveCustomer } = useCustomer();
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [form] = Form.useForm<CustomerFormType>();

    const codeId = useSelector((state: RootState) => state.customerStore.codeId);
    const provinces = useSelector((state: any) => state.dataSourceStore.provinces?.items || []);
    const citys = useSelector((state: any) => state.dataSourceStore.citys?.items || []);
    const payload: any = useSelector((state: RootState) => state.customerStore.payload)

    const handlSubmit = () => {
        form.validateFields().then(async (values) => {
        setConfirmLoading(true);
        try {
            await saveCustomer(codeId, values);

            message.success('Customer saved successfully');
            setOpen(false);
            form.resetFields();
        } catch (err) {
            message.error('Failed to save customer');
            console.error(err);
        } finally {
            setConfirmLoading(false);
        }})
        .catch((info) => {
            console.log('Validate Failed:', info);
        });
    };

    const handleCancel = () => {
        setOpen(false);
        form.resetFields();
    };

    const handleProvince = () => {
        dataSource.fetchProvinces();
    };

    const handleCity = () => {
        dataSource.fetchCitys();
    };

    useEffect(() => {
        if (payload && Object.keys(payload).length > 0) {
            form.setFieldsValue({
            name: payload.name || '',
            identityNo: payload.identityNo || '',
            npwp: payload.npwp || '',
            email: payload.email || '',
            phone: payload.phone || '',
            mobilePhone: payload.mobilePhone || '',
            provinceCode: payload.province?.code || '',
            cityCode: payload.city?.code || '',
            address: payload.address || '',
            companyType: payload.companyType || 'person',
            });
        } else {
            form.resetFields();
        }
    }, [payload, form]);

    return (
        <Modal
            title={codeId ? "Update Customer" : "Create Customer"}
            open={open}
            onOk={handlSubmit}
            confirmLoading={confirmLoading}
            onCancel={handleCancel}
            centered
            className='w-full md:!w-6/12'
        >
            <Form<CustomerFormType>
                form={form}
                layout="vertical"
                className="grid grid-cols-1 md:grid-cols-2 gap-x-3"
            >
                <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: 'Please input your name!' }]}
                >
                <Input
                    onChange={(e) => {
                    form.setFieldsValue({ name: e.target.value.toUpperCase() });
                    }}
                />
                </Form.Item>

                <Form.Item label="Identity No" name="identityNo" rules={[{ required: true, message: 'Please input your identity no!' }]}>
                    <Input />
                </Form.Item>

                <Form.Item label="NPWP" name="npwp" rules={[{ required: true, message: 'Please input your npwp!' }]}>
                    <Input />
                </Form.Item>

                <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Please input your email!' }]}>
                    <Input />
                </Form.Item>

                <Form.Item label="Phone" name="phone" rules={[{ required: true, message: 'Please input your phone!' }]}>
                    <Input />
                </Form.Item>

                <Form.Item label="Mobile Phone" name="mobilePhone" rules={[{ required: true, message: 'Please input your mobile phone!' }]}>
                    <Input />
                </Form.Item>

                <Form.Item label="Province Code" name="provinceCode" rules={[{ required: true, message: 'Please select your province!' }]}>
                <Select placeholder="Select Province" onFocus={handleProvince} allowClear>
                    {provinces.map((province: any) => (
                    <Option key={province.code} value={province.code}>
                        {province.name}
                    </Option>
                    ))}
                </Select>
                </Form.Item>

                <Form.Item label="City Code" name="cityCode" rules={[{ required: true, message: 'Please select your city!' }]}>
                <Select placeholder="Select City" onFocus={handleCity} allowClear>
                    {citys.map((city: any) => (
                    <Option key={city.code} value={city.code}>
                        {city.name}
                    </Option>
                    ))}
                </Select>
                </Form.Item>

                <Form.Item label="Address" name="address" rules={[{ required: true, message: 'Please input your address!' }]}>
                    <Input.TextArea rows={3} />
                </Form.Item>

                <Form.Item label="Company Type" name="companyType" rules={[{ required: true, message: 'Please select your company type!' }]}>
                <Select>
                    <Option value="person">Person</Option>
                    <Option value="company">Company</Option>
                </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
}

export default FormCustomer;
