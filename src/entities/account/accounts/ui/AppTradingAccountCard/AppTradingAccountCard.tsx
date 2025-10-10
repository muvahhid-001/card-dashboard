import React, { memo } from "react";
import st from "./AppTradingAccountCard.module.scss";
import type { AppTradingAccount } from "../../../model/types";
import { useTranslation } from "react-i18next";

interface Props {
  account: AppTradingAccount;
}

export const AppTradingAccountCard: React.FC<Props> = memo(({ account }) => {
  const handleOpenApp = () => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    if (isMobile) window.location.href = "myapp://open";
    else
      window.open(
        "https://appstore.com/myapp",
        "_blank",
        "noopener,noreferrer"
      );
  };
  const { t } = useTranslation();

  return (
    <div className={`${st.card} ${st.app}`}>
      <div className={st.firstBlock}>
        <h3 className={st.cardName}>
          {account.type === "AppTradingAccount" ? t("appTrading") : account.id}
        </h3>
      </div>
      <div className={st.lastBlock}>
        <p className={st.balance}>
          {t("balance")} - {account.balance} USD
        </p>
      </div>
      <div className={st.footer}>
        <button onClick={handleOpenApp} className={st.openApp}></button>
      </div>
    </div>
  );
});
