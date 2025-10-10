// model/types.ts
export interface StandardTradingAccount {
  type: "StandardTradingAccount";
  id: string;
  active: boolean;
  demo: boolean;
  equity: number;
  leverage: number;
  currency: string;
  data: Array<{ timestamp: number; value: number }>;
}

export interface AppTradingAccount {
  type: "AppTradingAccount";
  id: string;
  balance: number;
}

export type Account = StandardTradingAccount | AppTradingAccount;
