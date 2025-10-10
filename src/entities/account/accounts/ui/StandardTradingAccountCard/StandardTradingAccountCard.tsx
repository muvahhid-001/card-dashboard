import React, { useState } from "react";
import ChartMini from "../../../../../shared/ui/ChartMini/ChartMini";
import type { StandardTradingAccount } from "../../../model/types";
import { useTranslation } from "react-i18next";
import { useAccountStore } from "../../../../../app/stores/accountStore";

import st from "./StandardTradingAccountCard.module.scss";

interface Props {
  account: StandardTradingAccount;
}

export const StandardTradingAccountCard: React.FC<Props> = ({ account }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const reactivateAccount = useAccountStore((state) => state.reactivateAccount);

  const handleToggle = () => {
    if (!account.active && !isLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        reactivateAccount(account.id);
      }, 1500);
    }
  };

  const cardClass = account.demo
    ? st.demo
    : account.active
    ? st["standard-active"]
    : st["standard-inactive"];

  const statusClass = account.demo
    ? st.statusDemo
    : account.active
    ? st.statusActive
    : st.statusInactive;

  return (
    <div className={`${st.card} ${cardClass}`}>
      <div className={`${st.firstBlock} ${statusClass}`}>
        {!account.active && !account.demo && (
          <span className={st.inactiveMark}></span>
        )}
        <h3 className={st.cardName}>{account.id}</h3>
        <p className={st.currency}>{account.currency}</p>
      </div>

      {(account.active || account.demo) && (
        <div className={st.lastBlock}>
          <p className={st.equity}>
            {t("equity")} - {account.equity} USD
          </p>
          <p className={st.leverage}>
            {t("leverage")} - 1:{account.leverage}
          </p>
        </div>
      )}

      <div className={st.footer}>
        {!account.active && !account.demo ? (
          <>
            <span className={st.deactivated}>
              {isLoading ? t("reactivating") : t("reactivate")}
            </span>
            <label className={st.switch}>
              <input
                type="checkbox"
                checked={isLoading || account.active}
                disabled={isLoading}
                onChange={handleToggle}
              />
              <span
                className={`${st.slider} ${isLoading ? st.loading : ""}`}
              ></span>
            </label>
          </>
        ) : (
          <>
            {account.active && !account.demo && (
              <button className={st.deposit}></button>
            )}
            <ChartMini leverage={account.leverage} />
          </>
        )}
      </div>
    </div>
  );
};
