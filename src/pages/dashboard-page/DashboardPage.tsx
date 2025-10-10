import { CardList } from "../../entities/account/card-list/ui/CardList";
import LeftMenu from "../../widgets/left-menu/ui/LeftMenu";
import { TopMenu } from "../../widgets/top-menu/ui/TopMenu";

import st from "./DashboardPage.module.scss";

export const DashboardPage: React.FC = () => {
  return (
    <main className={st.Main}>
      <LeftMenu />
      <div className={st.RightSide}>
        <TopMenu />
        <CardList />
      </div>
    </main>
  );
};
