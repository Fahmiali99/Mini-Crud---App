import { Modal, Form, Input } from "antd";
import { useEffect } from "react";
import type { RootState } from "../../store";
import { useSelector } from "react-redux";

function TransactionForm({ open, setOpen }: any) {
  const [form] = Form.useForm();
    const transaction = useSelector((state: RootState) => state.transactionStore.transactionItem);

  useEffect(() => {
    if (transaction) {
      form.setFieldsValue({
        referenceNo: transaction.referenceNo,
        customerCode: transaction.customerCode,
        customerName: transaction.customerName,
        sales: transaction.sales,
        amountTotal: transaction.amountTotal,
        dateOrder: transaction.dateOrder,
        dateDue: transaction.dateDue,
        paidAt: transaction.paidAt,
      });
    }
  }, [transaction]);

  const handleCancel = () => {
    setOpen(false);
    form.resetFields();
  };

  return (
    <Modal
      title="Detail Transaction"
      open={open}
      centered
      footer={null}
      onCancel={handleCancel}
      className='w-full md:!w-5/12'
    >
      <Form
        form={form}
        layout="vertical"
        className="grid grid-cols-1 md:grid-cols-2 gap-3"
      >
        <Form.Item label="Reference No" name="referenceNo">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Customer Code" name="customerCode">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Customer Name" name="customerName">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Sales" name="sales">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Amount Total" name="amountTotal">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Order Date" name="dateOrder">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Due Date" name="dateDue">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
        <Form.Item label="Paid At" name="paidAt">
          <Input disabled className="!text-gray-800" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default TransactionForm;
