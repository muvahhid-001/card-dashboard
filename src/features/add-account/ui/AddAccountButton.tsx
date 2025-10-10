interface Props {
  activeCount: number;
  className?: string;
}

export const AddAccountButton: React.FC<Props> = ({
  activeCount,
  className,
}) => {
  const handleAdd = () => {
    if (activeCount >= 5) {
      alert("Нельзя добавить больше 5 активных счетов");
      return;
    }
    alert("Открыть модальное окно создания нового счёта");
  };

  return <button onClick={handleAdd} className={className}></button>;
};
