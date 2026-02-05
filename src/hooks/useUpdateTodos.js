import { useState } from 'react';


export const useUpdateTodos = (todo, setTodo) =>{
	const [isUpdating, setIsUpdating] = useState(false);
	const [inputValue, setInputValue] = useState('');
	const [error, setError] = useState(null);

	const handleInput = (event) => {
    setInputValue(event.target.value);
  	};

	const getObjectUpdate = () =>{

		console.log('Значение инпута:', inputValue);
		const userString = inputValue;
		const userArray = userString.split(',');
		
		if(userArray.length < 2 || userArray.length > 2){
			console.log('Неверный формат');
			setError('Введите данные в формате: номер, новый текст');
			return null
		}

		const taskNumber = Number(userArray[0].trim());
		
		if(taskNumber > todo.length){
			console.log(`Задачи с номером ${taskNumber} не существует`);
			setError(`Задачи с номером ${taskNumber} не существует. Максимальный номер: ${todo.length}`);

			return null;
		}
		
		const taskId = todo[taskNumber-1]?.id;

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

	const getObjectUpdateWithSorted = (sortedList) => {
        const userString = inputValue;
        const userArray = userString.split(',');
        
        if (userArray.length < 2 || userArray.length > 2) {
            console.log('Неверный формат');
            setError('Введите данные в формате: номер, новый текст');
            return null;
        }

        const taskNumber = Number(userArray[0].trim());
        
        if (taskNumber > sortedList.length) {
            console.log(`Задачи с номером ${taskNumber} не существует`);
            setError(`Задачи с номером ${taskNumber} не существует. Максимальный номер: ${sortedList.length}`);
            return null;
        }
        
        const taskFromSortedList = sortedList[taskNumber - 1];
        
        if (!taskFromSortedList || !taskFromSortedList.id) {
            console.log('Не удалось найти ID задачи');
            setError('Не удалось найти ID задачи');
            return null;
        }

        return {
            id: taskFromSortedList.id, 
            title: userArray[1].trim(),
        };
    };
	
	const requestUpdateTodo = (sortedList = null) => {
		const updateData = sortedList 
            ? getObjectUpdateWithSorted(sortedList)
            : getObjectUpdate();

		if(!updateData){
			return;
		}

		setIsUpdating(true);

		fetch(`http://localhost:3005/todos/${updateData.id}`, {
			method: 'PUT',
			headers: {'Content-Type': 'application/json; charset=utf-8'},
			body: JSON.stringify({
				title: updateData.title,
			})
		})
		.then((rawResponse) => rawResponse.json())
		.then((response) =>{
			console.log('Задача обновилась, ответ сервера:', response);
			const updatedTodos = todo.map(item => item.id === updateData.id ? { ...item, title: updateData.title } : item);
			setTodo(updatedTodos);
			setInputValue('');
		})
		.finally(()=> setIsUpdating(false));
	}

	return {
    isUpdating,
    inputValue,
    handleInput,
    requestUpdateTodo,
	error
  }
}

