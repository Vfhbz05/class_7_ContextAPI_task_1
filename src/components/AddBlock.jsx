import styles from '../App.module.css';
import { AppContext } from '../context';
import {useContext} from 'react';


export const AddBlock = () =>{
	const { addValue, onInput, isLoading, requestAddTodo, errorAdd } = useContext(AppContext); 

	return(
		<div className={styles.addBlock}>
					<h2>
					  Чтобы добавить задачу в список, введите текст задачи в поле ниже
					</h2>
					<input
					  className={styles.input2}
					  type="text"
					  value={addValue}
					  onChange={onInput}
					  placeholder="Пример: Сделать уборку на кухне"
					/>
					<button
					  className={styles.addBtn}
					  disabled={isLoading}
					  onClick={requestAddTodo}
					>
					  Добавить задачу
					</button>
					{errorAdd && <div className={styles.errorBlock}>{errorAdd}</div>}
				  </div>
	)
}
