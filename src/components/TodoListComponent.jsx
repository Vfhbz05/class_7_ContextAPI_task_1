import styles from '../App.module.css';
import { AppContext } from '../context';
import {useContext} from 'react';

export const TodoListComponent = () =>{
	const { toggleSort, sortAlphvit, displayTodos } = useContext(AppContext); 

	return(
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
					  <span className={styles.number}>{index + 1}.</span> {title}
					</div>
				  ))}
				</div>	
	)
}
