import { AddAccountButton } from "../../../../features/add-account/ui/AddAccountButton";
import { StandardTradingAccountCard } from "../../accounts/ui/StandardTradingAccountCard/StandardTradingAccountCard";
import { AppTradingAccountCard } from "../../accounts/ui/AppTradingAccountCard/AppTradingAccountCard";
import { useAccountStore } from "../../../../app/stores/accountStore";

import st from "./CardList.module.scss";

export const CardList: React.FC = () => {
  const accounts = useAccountStore((state) => state.accounts);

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
      <AddAccountButton className={st.add} />
    </section>
  );
};
