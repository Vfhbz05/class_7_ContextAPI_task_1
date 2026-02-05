import styles from '../App.module.css';
import { AppContext } from '../context';
import {useContext} from 'react';


export const DeleteBlock = () =>{
	const { deleteValue, onDeleteInput, isDeleting, handleDelete, errorDelete } = useContext(AppContext); 

	return(
		<div className={styles.deleteBlock}>
            <h2>
              Чтобы удалить задачу из списка, введите номер задачи в поле ниже
            </h2>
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
              onClick={handleDelete}
            >
              Удалить задачу
            </button>
            {errorDelete && (
              <div className={styles.errorBlock}>{errorDelete}</div>
            )}
          </div>
	)
}
