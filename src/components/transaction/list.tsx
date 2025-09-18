import { useSelector } from "react-redux";
import TableComponent from "../table";
import type { TransactionItem } from "../../types/transaction";

function TransactionList({ columns }: any) {
    const transactionStore = useSelector((state: any) => state.transactionStore.transaction);
    const transactions = transactionStore?.items || [];
    const isLoading = !transactionStore || transactionStore.responseCode !== "20000";

    const dataSource: TransactionItem[] = transactions.map((item: any, index: number) => ({
        key: index,
        referenceNo: item.referenceNo,
        customerCode: item.customer?.code,
        customerName: item.customer?.name,
        sales: item.sales,
        amountTotal: parseFloat(item.amountTotal),
        dateOrder: item.dateOrder,
        dateDue: item.dateDue,
        paidAt: item.paidAt,
    }));

    return (
        <div className="bg-white rounded-lg p-4">
            <TableComponent<TransactionItem>
                columns={columns}
                dataSource={dataSource}
                loading={isLoading}
                pagination={{ pageSize: 10 }}
                bordered
                scroll={{ x: 1200 }}
                size="middle"
            />
        </div>
    );
}

export default TransactionList;
