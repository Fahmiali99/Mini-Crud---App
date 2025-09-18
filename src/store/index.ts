import { configureStore } from "@reduxjs/toolkit";
import authentication from "./authentication";
import customer from "./customer";
import datasource from "./data-source"
import summary from "./summary"
import transaction from "./transaction"

export const store = configureStore({
  reducer: {
    authStore: authentication,
    customerStore: customer,
    dataSourceStore: datasource,
    summaryStore: summary,
    transactionStore: transaction,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;