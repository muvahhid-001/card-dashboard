import { useActiveStandardCount } from "../../../app/stores/accountStore";

interface Props {
  className?: string;
}

export const AddAccountButton: React.FC<Props> = ({ className }) => {
  const activeCount = useActiveStandardCount();

  const handleAdd = () => {
    if (activeCount >= 3) {
      alert("Нельзя добавить больше 5 активных счетов");
      return;
    }
    alert("Открыть модальное окно создания нового счёта");
  };

  return <button onClick={handleAdd} className={className}></button>;
};
