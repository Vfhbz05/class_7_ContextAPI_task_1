import { useContext } from "react";
import { ActionsContext, UiContext } from "../context";
import styles from "../App.module.css";


export const UpdateBlock = () => {
  const { inputValue, isUpdating, error } = useContext(UiContext);
  const { requestUpdateTodo, handleUpdate } = useContext(ActionsContext);

  return (
    <div className={styles.uppdateBlock}>
      <h2>
        Чтобы обновить одну из задач, введите через запятую номер этой задачи и
        новый текст задачи
      </h2>
      <input
        className={styles.input}
        type="text"
        value={inputValue}
        onChange={handleUpdate}
        placeholder="Пример: 1, Сделать уборку на кухне"
      />
      <button
        className={styles.updateBtn}
        disabled={isUpdating}
        onClick={requestUpdateTodo}
      >
        Обновить задачу
      </button>
      {error && <div className={styles.errorBlock}>{error}</div>}
    </div>
  );
};
