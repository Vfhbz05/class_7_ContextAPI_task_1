import { useState } from 'react';


export const useUpdateTodos = (setTodo) =>{
	const [isUpdating, setIsUpdating] = useState(false);
	const [inputValue, setInputValue] = useState('');
	const [error, setError] = useState(null);

	const handleInput = (event) => {
    setInputValue(event.target.value);
	setError(null);
  	};

	const getObjectUpdate = (todoList) =>{

		console.log('Значение инпута:', inputValue);
		const userString = inputValue;
		const userArray = userString.split(',');
		
		if(userArray.length !== 2){
			console.log('Неверный формат');
			setError('Введите данные в формате: номер, новый текст');
			return null;
		}

		const taskNumber = Number(userArray[0].trim());

		 if (isNaN(taskNumber) || taskNumber < 1) {
			setError('Введите корректный номер задачи');
			return null;
		}
		
		if(taskNumber > todoList.lendth){
			console.log(`Задачи с номером ${taskNumber} не существует`);
			setError(`Задачи с номером ${taskNumber} не существует. Максимальный номер: ${todoList.length}`);
			return null;
		}
		
		const taskId = todoList[taskNumber-1]?.id;

		if(!taskId){
			console.log('Не удалось найти ID задачи');
			setError('Не удалось найти ID задачи');
			return null
		}

		return {
			id: taskId,
			title: userArray[1].trim(),
		}
	}

	const requestUpdateTodo = (currentList) => {
	const todoListForValidation = Array.isArray(currentList) ? currentList : null;

	const updateData = getObjectUpdate(todoListForValidation);

	if(!updateData){
		return;
	}

	setIsUpdating(true);

	fetch(`http://localhost:3005/todos/${updateData.id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
		body: JSON.stringify({
			title: updateData.title,
      	}),
    })
    .then((rawResponse) => rawResponse.json())
    .then((response) => {
    	console.log('Задача обновилась, ответ сервера:', response);
        setTodo(prevTodos => prevTodos.map(item => 
          item.id === updateData.id ? { ...item, title: updateData.title } : item
    ));
    	setInputValue('');
        setError(null);
      })
    .catch((err) => {
        setError('Ошибка при обновлении задачи');
        console.error(err);
      })
    .finally(() => setIsUpdating(false));
	};

	return {
    isUpdating,
    inputValue,
    handleInput,
    requestUpdateTodo,
	error
  };
};

