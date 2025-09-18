export interface AuthState {
  token: string;
  user: any;
  forgot: any;
}

export interface CustomerState {
  customer: object[];
  payload: object[];
  codeId: any
}

export interface SummaryState {
    daily: object[]
    monthly: object[]
    yearly: object[]
    topCustomer: object[]
}

export interface TransactionState {
  transaction: object[];
  transactionItem: any
  referencesId: any
}