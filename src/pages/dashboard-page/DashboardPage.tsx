import React from "react";
import { CardList } from "../../entities/account/card-list/ui/CardList";
import type { Account } from "../../entities/account/model/types";
import st from "./DashboardPage.module.scss";
import LeftMenu from "../../widgets/left-menu/ui/LeftMenu";
import { TopMenu } from "../../widgets/top-menu/ui/TopMenu";

export const DashboardPage: React.FC = () => {
  const accounts: Account[] = [
    {
      type: "StandardTradingAccount",
      id: "9860900",
      active: false,
      demo: true,
      equity: 1500,
      leverage: 30,
      currency: "USD",
      data: [{ timestamp: Date.now(), value: 1500 }],
    },
    {
      type: "StandardTradingAccount",
      id: "5674567",
      active: true,
      demo: false,
      equity: 2000,
      leverage: 100,
      currency: "USD",
      data: [{ timestamp: Date.now(), value: 2000 }],
    },
    {
      type: "StandardTradingAccount",
      id: "8718309",
      active: true,
      demo: false,
      equity: 1800,
      leverage: 50,
      currency: "EUR",
      data: [{ timestamp: Date.now(), value: 1800 }],
    },
    {
      type: "AppTradingAccount",
      id: "App Trading Account",
      balance: 3000,
    },
    {
      type: "StandardTradingAccount",
      id: "1432542",
      active: false,
      demo: false,
      equity: 0,
      leverage: 0,
      currency: "USD",
      data: [],
    },
  ];

  return (
    <main className={st.Main}>
      <LeftMenu />
      <div className={st.RightSide}>
        <TopMenu />
        <CardList accounts={accounts} />
      </div>
    </main>
  );
};
