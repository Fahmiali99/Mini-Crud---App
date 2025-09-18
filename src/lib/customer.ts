import axios from "axios";
import { useDispatch } from "react-redux";
import { CUSTOMER_LIST_URL, CUSTOMER_TRX_URL } from "../config/urlapi";
import { setCustomer, setPost } from "../store/customer";

export const useCustomer = () => {
    const dispatch = useDispatch();
    const token = localStorage.getItem("user-token");

    const fetchList = async () => {
        try {
            const response = await axios.get(CUSTOMER_LIST_URL, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            return dispatch(setCustomer(response.data));
        } catch (error) {
            console.error("Fetch customer list failed:", error);
            throw error;
        }
    };

    const fetchById = async (codeId: string) => {
        try {
            const response = await axios.get(`${CUSTOMER_TRX_URL}/${codeId}`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            });
            dispatch(setPost(response.data));
            return response.data;
        } catch (error) {
            console.error("Fetch customer by ID failed:", error);
            throw error;
        }
    };

    const saveCustomer = async (codeId: any, data: any) => {
        try {
            const response = codeId
            ? await axios.put(`${CUSTOMER_TRX_URL}/${codeId}`, data, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                })
            : await axios.post(CUSTOMER_TRX_URL, data, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                });

            dispatch(setPost(response.data));
            return response.data;
        } catch (error) {
            console.error("Post customer failed:", error);
            throw error;
        }
    };

    return { fetchList, saveCustomer, fetchById };
};
