import axios from "axios";
import { CITY_LIST_URL, PROVINCE_LIST_URL } from "../config/urlapi";
import { useDispatch } from "react-redux";
import { setCitys, setProvinces } from "../store/data-source";

export const useDataSource = () => {
    const dispatch = useDispatch()
    const token = localStorage.getItem("user-token");
    const fetchProvinces = async () => {
        try {
            const response = await axios.get(PROVINCE_LIST_URL,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );

            dispatch(setProvinces(response.data));
            return response.data
        } catch (error) {
            throw error;
        }
    };

    const fetchCitys = async () => {
        try {
            const response = await axios.get(CITY_LIST_URL,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );

            dispatch(setCitys(response.data));
            return response.data
        } catch (error) {
            throw error;
        }
    };

    return { fetchProvinces, fetchCitys }
}
