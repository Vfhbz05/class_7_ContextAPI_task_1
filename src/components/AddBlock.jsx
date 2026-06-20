import styles from "../App.module.css";
import { ActionsContext, UiContext } from "../context";
import { useState, useContext } from "react";

export const AddBlock = () => {

	const [localAddValue, setLocalAddValue] = useState('');

	const { isLoading, errorAdd } = useContext(UiContext);
	const { requestAddTodo } = useContext(ActionsContext);

	const handleAddClick  = () => {
		if(!localAddValue.trim()) return;

		requestAddTodo(localAddValue);
		setLocalAddValue('');
	}
	
  return (
    <div className={styles.addBlock}>
      <h2>Чтобы добавить задачу в список, введите текст задачи в поле ниже</h2>
      <input
        className={styles.input2}
        type="text"
        value={localAddValue}
        onChange={(e)=>setLocalAddValue(e.target.value)}
        placeholder="Пример: Сделать уборку на кухне"
      />
      <button
        className={styles.addBtn}
        disabled={isLoading}
        onClick={handleAddClick}
      >
        Добавить задачу
      </button>
      {errorAdd && <div className={styles.errorBlock}>{errorAdd}</div>}
    </div>
  );
};
