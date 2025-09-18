import axios from "axios"
import { useDispatch } from "react-redux"
import { SUMMARY_LIST_URL } from "../config/urlapi"
import { setDaily, setMonthly, setTopCustomer, setYearly } from "../store/summary"

interface FetchParams {
  startDate?: string
  endDate?: string
  startMonth?: string
  endMonth?: string
  year?: string
  limit?: number
  code?: string
}

export const useSummary = () => {
    const dispatch = useDispatch()
    const token = localStorage.getItem("user-token")

    const fetchList = async (key: string, params: FetchParams = {}) => {
        try {
            const response = await axios.get(`${SUMMARY_LIST_URL}/${key}`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                    },
                    params,
                }
            )

            switch (key) {
                case "daily-transactions":
                    dispatch(setDaily(response.data.items))
                    break
                case "monthly-transactions":
                    dispatch(setMonthly(response.data.items))
                    break
                case "yearly-transactions":
                    dispatch(setYearly(response.data))
                    break
                case "top-customers":
                    dispatch(setTopCustomer(response.data.items))
                    break
            }

            return response.data
        } catch (error) {
            console.error("Fetch summary failed:", error)
            throw error
        }
    }

    return { fetchList }
}
