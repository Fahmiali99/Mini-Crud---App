import axios from "axios";
import { useDispatch } from "react-redux";
import { TRANSACTION_LIST_URL } from "../config/urlapi";
import { setTransaction, setTransactionItem } from "../store/transaction";

interface FetchParams {
  page?: number
  perPage?: number
  sortBy?: string
  sortDirection?: "asc" | "desc"
  startDate?: string
  endDate?: string
  search?: string
  customerCode?: string
}

export const useTransaction = () => {
    const dispatch = useDispatch();
    const token = localStorage.getItem("user-token");

    const fetchList = async (params: FetchParams = {}) => {
        try {
            const response = await axios.get(TRANSACTION_LIST_URL, {
                headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                },
                params,
            })

            dispatch(setTransaction(response.data))
            return response.data
        } catch (error) {
            console.error("Fetch transaction list failed:", error)
            throw error
        }
    }

    const fetchById = async (codeId: string) => {
        try {
            const response = await axios.get(`${TRANSACTION_LIST_URL}/${codeId}`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            dispatch(setTransactionItem(response.data));
            return response.data;
        } catch (error) {
            console.error("Fetch customer by ID failed:", error);
            throw error;
        }
    };

    return { fetchList, fetchById }
}