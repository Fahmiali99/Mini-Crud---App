import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tag, Space, Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import LayoutAdmin from "../../components/layoutAdmin";
import type { RootState } from "../../store";
import { useEffect } from "react";
import { useCustomer } from "../../lib/customer";
import type { ColumnsType } from 'antd/es/table';
import TableComponent from '../../components/table';
import type { CustomerDataType } from "../../types/customer";
import FormCustomer from "../../components/customer/form";
import { setCodeId } from "../../store/customer";

function Customer() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const { fetchList, fetchById } = useCustomer();
  const customer: any = useSelector((state: RootState) => state.customerStore.customer);
  const codeId = useSelector((state: RootState) => state.customerStore.codeId)

  useEffect(() => {
    fetchList();
  }, []);

  const transformedData: CustomerDataType[] = customer?.items?.map((item: any, index: number) => ({
    key: item.code || index.toString(),
    code: item.code,
    name: item.name,
    companyType: item.companyType,
    type: item.type,
    areaCode: item.areaCode,
    province: item.province,
    city: item.city,
    subdistrict: item.subdistrict,
    address: item.address,
  })) || [];

  const columns: ColumnsType<CustomerDataType> = [
    {
      title: 'Customer Code',
      dataIndex: 'code',
      width: 150,
      sorter: (a, b) => a.code.localeCompare(b.code),
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Customer Name',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text: string) => <a>{text}</a>,
    },
    {
      title: 'Company Type',
      dataIndex: 'companyType',
      width: 130,
      filters: [
        { text: 'Person', value: 'person' },
        { text: 'Company', value: 'company' },
      ],
      onFilter: (value, record) => record.companyType === value,
      render: (companyType: string) => (
        <Tag color={companyType === 'person' ? 'blue' : 'green'}>
          {companyType.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      width: 120,
      filters: [
        { text: 'Prospect', value: 'PROSPECT' },
        { text: 'Customer', value: 'CUSTOMER' },
      ],
      onFilter: (value, record) => record.type === value,
      render: (type: string) => (
        <Tag color={type === 'PROSPECT' ? 'orange' : 'green'}>
          {type}
        </Tag>
      ),
    },
    {
      title: 'Area Code',
      dataIndex: 'areaCode',
      width: 120,
    },
    {
      title: 'Province',
      key: 'province',
      width: 180,
      sorter: (a, b) => a.province.name.localeCompare(b.province.name),
      render: (_, record) => record.province?.name || '-',
    },
    {
      title: 'City',
      width: 200,
      sorter: (a, b) => a.city.name.localeCompare(b.city.name),
      render: (_, record) => record.city?.name || '-',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      ellipsis: true,
      render: (address: string) => (
        <span title={address}>{address}</span>
      ),
    },
    {
      title: 'Action',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            title="Edit"
          />
        </Space>
      ),
    },
  ];

  const handleEdit = async (record: CustomerDataType) => {
    try {
      await fetchById(record.code);
      dispatch(setCodeId(record.code));
      setOpen(true);
    } catch (err) {
      console.error("Failed to fetch customer detail:", err);
    }
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    console.log('Table changed:', { pagination, filters, sorter });
  };
  const isLoading = !customer || customer.responseCode !== "20000";

  return (
    <React.Fragment>
      <LayoutAdmin>
        <div>
          <div className="space-y-1 md:space-y-3">
            <h1 className="text-xl md:text-2xl !font-semibold">Customer Management</h1>
            <p className="text-gray-500">Manage your customers and prospects data</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-3">
            <div className="border rounded-lg border-gray-100 p-6 shadow">
              <h1 className="text-blue-500">Total Customers</h1>
              <h1 className="text-2xl font-semibold" >{transformedData.length}</h1>
            </div>
            <div className="border rounded-lg border-gray-100 p-6 shadow">
              <h1 className="text-green-500">Active</h1>
              <h1 className="text-2xl font-semibold"  >{transformedData.filter(item => item.type === 'CUSTOMER').length}</h1>
            </div>
            <div className="border rounded-lg border-gray-100 p-6 shadow">
              <h1 className="text-orange-500">Prospects</h1>
              <h1 className="text-2xl font-semibold"  >{transformedData.filter(item => item.type === 'PROSPECT').length}</h1>
            </div>
          </div>

          <div className='bg-white rounded-lg '>
            <TableComponent<CustomerDataType>
              columns={columns}
              dataSource={transformedData}
              loading={isLoading}
              onChange={handleTableChange}
              pagination={{
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => 
                  `${range[0]}-${range[1]} of ${total} customers`,
                pageSizeOptions: ['10', '20', '50', '100'],
                defaultPageSize: 10,
              }}
              scroll={{ x: 1200 }}
              size="middle"
              bordered
              title={() => (
                <div className="flex justify-between items-center">
                  <span>Customer List</span>
                  <Button
                    type="primary"
                    onClick={() => {
                      dispatch(setCodeId(""));
                      setOpen(true);
                    }}
                  >
                    Add New Customer
                  </Button>
                </div>
              )}
            />
          </div>
        </div>
      </LayoutAdmin>
      <FormCustomer open={open} setOpen={setOpen} codeId={codeId}/>
    </React.Fragment>
  );
}

export default Customer;