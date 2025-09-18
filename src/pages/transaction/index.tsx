import { useState, useEffect } from "react";
import { Input, Space, Button } from "antd";
import LayoutAdmin from "../../components/layoutAdmin";
import TransactionList from "../../components/transaction/list";
import TransactionForm from "../../components/transaction/form";
import { filterTransactionBuilder } from "../../common/filter-builder";
import { useTransaction } from "../../lib/transaction";
import { useDebounce } from "../../utls/debounce";
import { useDispatch } from "react-redux";
import { setTransactionItem } from "../../store/transaction";
import type { TransactionItem } from "../../types/transaction";
import { EditOutlined } from "@ant-design/icons";

function Transaction() {
  const dispatch = useDispatch();
  const [filters, setFilters] = useState<any>({
    page: 1,
    perPage: 10,
    sortBy: "created_at",
    sortDirection: "desc",
  });
  const debouncedFilters = useDebounce(filters, 500);
  const activeFilters = filterTransactionBuilder;
  const { fetchList } = useTransaction();
  const [open, setOpen] = useState(false)

  const getToday = (): string => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  useEffect(() => {
    fetchList({
      page: debouncedFilters.page || 1,
      perPage: debouncedFilters.perPage || 10,
      sortBy: debouncedFilters.sortBy || "created_at",
      sortDirection: debouncedFilters.sortDirection || "desc",
      startDate: debouncedFilters.startDate || getToday(),
      endDate: debouncedFilters.endDate || getToday(),
      search: debouncedFilters.search || "",
      customerCode: debouncedFilters.customerCode || "",
    });
  }, [debouncedFilters]);

  const handleChange = (key: string, value: string) => {
    setFilters((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleEdit = (record: TransactionItem) => {
    setOpen(!open)
    dispatch(setTransactionItem(record));
  };

  const columns = [
    { title: "Reference No", dataIndex: "referenceNo", key: "referenceNo" },
    { title: "Customer Code", dataIndex: "customerCode", key: "customerCode" },
    { title: "Customer Name", dataIndex: "customerName", key: "customerName" },
    { title: "Sales", dataIndex: "sales", key: "sales" },
    { 
      title: "Amount Total", 
      dataIndex: "amountTotal", 
      key: "amountTotal", 
      render: (value: number) => `Rp ${Number(value).toLocaleString("id-ID")}` 
    },
    { title: "Order Date", dataIndex: "dateOrder", key: "dateOrder" },
    { title: "Due Date", dataIndex: "dateDue", key: "dateDue" },
    { title: "Paid At", dataIndex: "paidAt", key: "paidAt" },
    {
      title: "Action",
      width: 120,
      fixed: "right",
      render: (_: any, record: TransactionItem) => (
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

  return (
    <>
      <LayoutAdmin>
        <div className="space-y-1 md:space-y-3">
          <h1 className="text-xl md:text-2xl !font-semibold">Transaction Management</h1>
          <p className="text-gray-500">Manage your transaction data</p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 bg-gray-50 md:bg-transparent rounded-lg p-3 md:p-0">
          {activeFilters.map((filter) => (
            <div key={filter.key} className="w-full">
              <label className="text-sm text-gray-500 block mb-1">{filter.label}</label>
              <Input
                type={filter.type === "string" ? "text" : filter.type}
                value={filters[filter.key] || ""}
                onChange={(e) => handleChange(filter.key, e.target.value)}
              />
            </div>
          ))}
        </div>

        <TransactionList columns={columns} />
      </LayoutAdmin>

      <TransactionForm open={open} setOpen={setOpen}/>
    </>
  );
}

export default Transaction;
