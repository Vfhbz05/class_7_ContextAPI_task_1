import styles from "../App.module.css";
import { UiContext, ActionsContext } from "../context";
import { useContext } from "react";

export const DeleteBlock = () => {
	const { deleteValue, isDeleting, errorDelete } = useContext(UiContext);
	const { onDeleteInput, requestDeleteTodo } = useContext(ActionsContext);
	
  return (
    <div className={styles.deleteBlock}>
      <h2>Чтобы удалить задачу из списка, введите номер задачи в поле ниже</h2>
      <input
        className={styles.input3}
        type="text"
        value={deleteValue}
        onChange={onDeleteInput}
        placeholder="Пример: 1"
      />
      <button
        className={styles.deleteBtn}
        disabled={isDeleting}
        onClick={requestDeleteTodo}
      >
        Удалить задачу
      </button>
      {errorDelete && <div className={styles.errorBlock}>{errorDelete}</div>}
    </div>
  );
};
