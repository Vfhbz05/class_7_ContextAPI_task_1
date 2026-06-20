import { useContext } from "react";
import { UiContext, ActionsContext, TodosContext } from "../context";
import styles from "../App.module.css";

export const TodoListComponent = () => {
	const displayTodos = useContext(TodosContext);
	const { sortAlphvit, isTodoLoading, todosError, errorUpdate, errorDelete } = useContext(UiContext);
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
	  {isTodoLoading && (
		<div className={styles.sortInfo}>⏳ Загрузка списка задач с сервера...</div>
	  )}
	  {todosError && (
		<div className={styles.errorBlock}>{todosError}</div>
	  )}
	  {errorUpdate && <div className={styles.errorBlock}>{errorUpdate}</div>}
      {errorDelete && <div className={styles.errorBlock}>{errorDelete}</div>}

      {!isTodoLoading && !todosError && ( 
		(displayTodos.map(({ id, title }, index) => (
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
      ))
	  ))}
    </div>
  );
};
