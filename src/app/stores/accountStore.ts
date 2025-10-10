// stores/accountStore.ts
import { create } from "zustand";
import type {
  Account,
  AppTradingAccount,
  StandardTradingAccount,
} from "../../entities/account/model/types";

interface AccountState {
  accounts: Account[];
  addAccount: (account: Account) => void;
  reactivateAccount: (accountId: string) => void;
  updateAccount: <T extends Account>(
    accountId: string,
    updates: Partial<T>
  ) => void;
}

export const useAccountStore = create<AccountState>((set, get) => ({
  accounts: [
    {
      type: "StandardTradingAccount",
      id: "DEMO-9860900",
      active: false,
      demo: true,
      equity: 1500,
      leverage: 30,
      currency: "USD",
      data: [{ timestamp: Date.now(), value: 1500 }],
    } as StandardTradingAccount,
    {
      type: "StandardTradingAccount",
      id: "5674567",
      active: true,
      demo: false,
      equity: 2000,
      leverage: 100,
      currency: "USD",
      data: [{ timestamp: Date.now(), value: 2000 }],
    } as StandardTradingAccount,
    {
      type: "StandardTradingAccount",
      id: "8718309",
      active: true,
      demo: false,
      equity: 1800,
      leverage: 50,
      currency: "EUR",
      data: [{ timestamp: Date.now(), value: 1800 }],
    } as StandardTradingAccount,
    {
      type: "AppTradingAccount",
      id: "App Trading Account",
      balance: 3000,
    } as AppTradingAccount,
    {
      type: "StandardTradingAccount",
      id: "1432542",
      active: false,
      demo: false,
      equity: 0,
      leverage: 0,
      currency: "USD",
      data: [],
    } as StandardTradingAccount,
  ],

  addAccount: (account: Account) => {
    const state = get();
    const activeStandardCount = state.accounts.filter(
      (a) => a.type === "StandardTradingAccount" && a.active
    ).length;

    if (
      account.type === "StandardTradingAccount" &&
      account.active &&
      activeStandardCount >= 5
    ) {
      alert("Нельзя добавить больше 5 активных счетов");
      return;
    }

    set({ accounts: [...state.accounts, account] });
  },

  reactivateAccount: (accountId: string) => {
    const state = get();
    const activeStandardCount = state.accounts.filter(
      (a) => a.type === "StandardTradingAccount" && a.active
    ).length;

    if (activeStandardCount >= 5) {
      alert("Нельзя иметь больше 5 активных счетов");
      return;
    }

    set({
      accounts: state.accounts.map((account) =>
        account.id === accountId && account.type === "StandardTradingAccount"
          ? ({ ...account, active: true } as StandardTradingAccount)
          : account
      ),
    });
  },

  updateAccount: <T extends Account>(
    accountId: string,
    updates: Partial<T>
  ) => {
    const state = get();
    set({
      accounts: state.accounts.map((account) =>
        account.id === accountId ? ({ ...account, ...updates } as T) : account
      ),
    });
  },
}));

export const useActiveStandardCount = () => {
  return useAccountStore(
    (state) =>
      state.accounts.filter(
        (a) => a.type === "StandardTradingAccount" && a.active
      ).length
  );
};
