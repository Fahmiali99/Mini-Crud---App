import { Input, Tabs, type TabsProps } from "antd"
import LayoutAdmin from "../../components/layoutAdmin"
import SumaryList from "../../components/summary/list"
import { useSummary } from "../../lib/summary"
import { useState, useEffect } from "react"
import { useDebounce } from "../../utls/debounce"
import { filterSummaryBuilder } from "../../common/filter-builder"

interface FilterValues {
  [key: string]: any
}

function Summary() {
  const { fetchList } = useSummary()
  const [activeKey, setActiveKey] = useState("daily")
  const [filters, setFilters] = useState<FilterValues>({})
  const debouncedFilters = useDebounce(filters, 500)

  const fetchData = (key: string, params: any = {}) => {
    const now = new Date()
    const pad = (n: number) => n.toString().padStart(2, "0")
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
    const currentYear = now.getFullYear()
    const currentMonth = `${pad(now.getMonth() + 1)}`

    switch (key) {
      case "daily":
        fetchList("daily-transactions", {
          startDate: params.startDate || today,
          endDate: params.endDate || today,
          code: params.code || undefined,
        })
        break
      case "monthly":
        fetchList("monthly-transactions", {
          startMonth: params.startMonth || `${currentYear}-${currentMonth}`,
          endMonth: params.endMonth || `${currentYear}-${currentMonth}`,
          code: params.code || undefined,
        })
        break
      case "yearly":
        fetchList("yearly-transactions", {
          year: params.year || currentYear.toString(),
          code: params.code || undefined,
        })
        break
      case "topCustomer":
        fetchList("top-customers", {
          startDate: params.startDate || today,
          endDate: params.endDate || today,
          limit: params.limit || 5,
        })
        break
    }
  }

  useEffect(() => {
    fetchData(activeKey, debouncedFilters)
  }, [activeKey, debouncedFilters])

  const summaryTabs: TabsProps['items'] = [
    { key: 'daily', label: 'Daily Transactions', children: <SumaryList type="daily" /> },
    { key: 'monthly', label: 'Monthly Transactions', children: <SumaryList type="monthly" /> },
    { key: 'yearly', label: 'Yearly Transactions', children: <SumaryList type="yearly" /> },
    { key: 'topCustomer', label: 'Top Customers', children: <SumaryList type="topCustomer" /> },
  ]
  const activeFilters = filterSummaryBuilder.find(f => f.key === activeKey)?.children || []

  return (
    <LayoutAdmin>
      <div>
        <div className="space-y-1 md:space-y-3">
          <h1 className="text-xl md:text-2xl !font-semibold">Summary Management</h1>
          <p className="text-gray-500">Manage your summary data</p>
        </div>

        <div>
          <div className="w-full block md:flex space-y-3 md:space-y-0 gap-2 mb-4 bg-gray-50 md:bg-transparent rounded-lg p-3 md:p-0">
            {activeFilters.map(filter => (
              <div key={filter.key} className="w-full md:w-8/12 lg:w-2/12">
                <label className="text-sm text-gray-500 block mb-1">{filter.label}</label>
                <Input
                  type={filter.type === "text" ? "text" : filter.type}
                  value={filters[filter.key] || ""}
                  onChange={e =>
                    setFilters(prev => ({ ...prev, [filter.key]: e.target.value }))
                  }
                />
              </div>
            ))}
          </div>

          <Tabs
            activeKey={activeKey}
            items={summaryTabs}
            onChange={key => setActiveKey(key)}
          />
        </div>
      </div>
    </LayoutAdmin>
  )
}

export default Summary
