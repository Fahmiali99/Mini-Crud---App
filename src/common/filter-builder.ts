export const filterSummaryBuilder = [
    { title: "Daily", key: "daily", children: [
        { label: "Start Date", key: "startDate", type: "date" },
        { label: "End Date", key: "endDate", type: "date" },
        { label: "Sales Code", key: "code", type: "text" },
    ]},
    { title: "Monthly", key: "monthly", children: [
        { label: "Start Month", key: "startMonth", type: "month" },
        { label: "End Month", key: "endMonth", type: "month" },
        { label: "Sales Code", key: "code", type: "text" },
    ]},
    { title: "Yearly", key: "yearly", children: [
        { label: "Year", key: "year", type: "number" },
        { label: "Sales Code", key: "code", type: "text" },
    ]},
    { title: "Top Customers", key: "topCustomer", children: [
        { label: "Start Date", key: "startDate", type: "date" },
        { label: "End Date", key: "endDate", type: "date" },
        { label: "Limit", key: "limit", type: "number" },
    ]},
]

export const filterTransactionBuilder = [
  { label: "Page", key: "page", type: "number" },
  { label: "Per Page", key: "perPage", type: "number" },
  { label: "Sort By", key: "sortBy", type: "string" },
  { label: "Sort Direction", key: "sortDirection", type: "string" },
  { label: "Start Date", key: "startDate", type: "date" },
  { label: "End Date", key: "endDate", type: "date" },
  { label: "Search", key: "search", type: "string" },
  { label: "Customer Code", key: "customerCode", type: "string" },
];
