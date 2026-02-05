import styles from '../App.module.css';
import { AppContext } from '../context';
import {useContext} from 'react';


export const UpdateBlock = () =>{
	const { inputValue, handleInput, isUpdating, handleUpdate, error } = useContext(AppContext); 

	return(
		 <div className={styles.uppdateBlock}>
					 <h2>
					   Чтобы обновить одну из задач, введите через запятую номер этой
					   задачи и новый текст задачи
					 </h2>
					 <input
					   className={styles.input}
					   type="text"
					   value={inputValue}
					   onChange={handleInput}
					   placeholder="Пример: 1, Сделать уборку на кухне"
					 />
					 <button
					   className={styles.updateBtn}
					   disabled={isUpdating}
					   onClick={handleUpdate}
					 >
					   Обновить задачу
					 </button>
					 {error && <div className={styles.errorBlock}>{error}</div>}
				   </div>
	)
}
