import st from "./TopMenu.module.scss";
import { LanguageSwitcher } from "../../../features/language-switcher/ui/LanguageSwitcher";

export const TopMenu: React.FC = () => {
  return (
    <section className={st.TopMenu}>
      <LanguageSwitcher />
    </section>
  );
};
