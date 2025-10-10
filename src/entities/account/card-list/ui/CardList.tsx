import type { Account } from "../../model/types";
import st from "./CardList.module.scss";
import { AddAccountButton } from "../../../../features/add-account/ui/AddAccountButton";
import { StandardTradingAccountCard } from "../../accounts/ui/StandardTradingAccountCard/StandardTradingAccountCard";
import { AppTradingAccountCard } from "../../accounts/ui/AppTradingAccountCard/AppTradingAccountCard";

interface Props {
  accounts: Account[];
}

export const CardList: React.FC<Props> = ({ accounts }) => {
  const activeStandardCount = accounts.filter(
    (a) => a.type === "StandardTradingAccount" && a.active
  ).length;

  return (
    <section className={st.CardList}>
      {accounts.map((account) => {
        if (account.type === "StandardTradingAccount") {
          return (
            <StandardTradingAccountCard key={account.id} account={account} />
          );
        }
        if (account.type === "AppTradingAccount") {
          return <AppTradingAccountCard key={account.id} account={account} />;
        }
        return null;
      })}
      <AddAccountButton activeCount={activeStandardCount} className={st.add} />
    </section>
  );
};
