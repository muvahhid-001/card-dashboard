import React, { useState } from "react";
import ChartMini from "../../../../../shared/ui/ChartMini/ChartMini";
import st from "./StandardTradingAccountCard.module.scss";
import type { StandardTradingAccount } from "../../../model/types";
import { useTranslation } from "react-i18next";

interface Props {
  account: StandardTradingAccount;
}

export const StandardTradingAccountCard: React.FC<Props> = ({ account }) => {
  const [isReactivated, setIsReactivated] = useState(account.active);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();

  const handleToggle = () => {
    if (!isReactivated && !isLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setIsReactivated(true);
      }, 1500);
    }
  };

  const cardClass = account.demo
    ? st.demo
    : isReactivated
    ? st["standard-active"]
    : st["standard-inactive"];

  const statusClass = account.demo
    ? st.statusDemo
    : isReactivated
    ? st.statusActive
    : st.statusInactive;

  return (
    <div className={`${st.card} ${cardClass}`}>
      <div className={`${st.firstBlock} ${statusClass}`}>
        {!isReactivated && !account.demo && (
          <span className={st.inactiveMark}></span>
        )}
        <h3 className={st.cardName}>{account.id}</h3>
        <p className={st.currency}>{account.currency}</p>
      </div>

      {(isReactivated || account.demo) && (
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
        {!isReactivated && !account.demo ? (
          <>
            <span className={st.deactivated}>
              {isLoading ? t("reactivating") : t("reactivate")}
            </span>
            <label className={st.switch}>
              <input
                type="checkbox"
                checked={isLoading || isReactivated}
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
            {isReactivated && !account.demo && (
              <button className={st.deposit}></button>
            )}
            <ChartMini leverage={account.leverage} />
          </>
        )}
      </div>
    </div>
  );
};
