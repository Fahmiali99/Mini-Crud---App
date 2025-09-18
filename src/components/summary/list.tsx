import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import TableComponent from "../table";

interface SumaryListProps {
  type: "daily" | "monthly" | "yearly" | "topCustomer";
}

export default function SumaryList({ type }: SumaryListProps) {
  const summaryStore = useSelector((state: RootState) => state.summaryStore);
  const { daily, monthly, yearly, topCustomer }: any = summaryStore;

  let dataToShow: any[] = [];
  let columns: any[] = [];

  switch (type) {
    case "daily":
      dataToShow = daily || [];
      columns = [
        { title: "Date", dataIndex: "date", key: "date" },
        { title: "Amount", dataIndex: "amount", key: "amount" },
      ];
      break;

    case "monthly":
      dataToShow = monthly || [];
      columns = [
        { title: "Month", dataIndex: "month", key: "month" },
        { title: "Current", dataIndex: "current", key: "current" },
        { title: "Previous", dataIndex: "previous", key: "previous" },
        { title: "Growth (%)", dataIndex: "growth", key: "growth" },
      ];
      break;

    case "yearly":
      dataToShow = yearly
        ? [
            { ...yearly.previous, label: "Previous", key: "previous" },
            { ...yearly.current, label: "Current", key: "current" },
          ]
        : [];
      columns = [
        { title: "Label", dataIndex: "label", key: "label" },
        { title: "Year", dataIndex: "year", key: "year" },
        { title: "Amount", dataIndex: "amount", key: "amount" },
      ];
      break;

    case "topCustomer":
      dataToShow = (topCustomer || []).map((item: any, index: number) => ({
        key: index,
        code: item.customer.code,
        name: item.customer.name,
        companyType: item.customer.companyType,
        amount: item.amount,
      }));
      columns = [
        { title: "Customer Code", dataIndex: "code", key: "code" },
        { title: "Customer Name", dataIndex: "name", key: "name" },
        { title: "Company Type", dataIndex: "companyType", key: "companyType" },
        { title: "Amount", dataIndex: "amount", key: "amount" },
      ];
      break;
  }

  const isLoading = !dataToShow || dataToShow.length === 0;

  return (
    <div className="space-y-2">
      <TableComponent
        columns={columns}
        dataSource={dataToShow}
        loading={isLoading}
        bordered
        size="middle"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
