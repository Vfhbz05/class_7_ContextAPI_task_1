import { useContext } from "react";
import { UiContext, ActionsContext } from "../context";
import styles from "../App.module.css";

export const TodoListComponent = () => {
  const { sortAlphvit, displayTodos } = useContext(UiContext);
  const { toggleSort, handleDeleteClick, handleUpdateClick } = useContext(ActionsContext);

  return (
    <div className={styles.todoList}>
      <h1 className={styles.title}>Список задач:</h1>
      <button
        className={`${styles.sortBtn} ${
          sortAlphvit ? styles.sortBtnActive : ""
        }`}
        onClick={toggleSort}
      >
        {sortAlphvit ? "Отключить сортировку" : "Сортировать по алфавиту"}
      </button>
      <div className={styles.sortInfo}>
        {sortAlphvit ? "Сортировка по алфавиту" : "Без сортировки"}
      </div>
      {displayTodos.map(({ id, title }, index) => (
        <div key={id} className={styles.todo}>
		
				<span className={styles.number}>{index + 1}</span> 
				<span>{title}</span>
			

			<div className = {styles.todoActions}>
				<button 
					className = {styles.editBtnInline} 
					title = 'Редактировать'
					onClick = {()=> handleUpdateClick(id, title)}
				>✏️</button>

				<button
					className={styles.deleteBtnInline}
					title ='Удалить'
					onClick = {() => handleDeleteClick(id)}
				>
					❌
				</button>
			</div>
        </div>
      ))}
    </div>
  );
};
