import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { tasksSlice, type Task, type TaskId } from '../../modules/tasks.slice'
import { fullDayToday } from '../../utils/date'
import { TaskNotify } from '../TaskNotify/TaskNotify'
import styles from './Tasks.module.css'

export function Tasks({ sortType }: { sortType: string }) {
	const allTask: Task[] = useAppSelector(
		tasksSlice.selectors.selectTasksByStore
	)
	const allTaskNotify = allTask.filter(item => item.isNotify == true)
	const date = new Date()
	const dispatch = useAppDispatch()

	function doneTask(id: TaskId) {
		dispatch(tasksSlice.actions.completeTask({ id }))
	}
	function deleteTask(index: number) {
		dispatch(tasksSlice.actions.deleteTask({ index }))
	}

	const allTaskElements = (sortType: string) => {
		const today = fullDayToday(date)
		const filteredTasks =
			sortType == 'today' ? allTask.filter(item => item.date == today) : allTask

		return filteredTasks.map((item, index) => (
			<li
				className={styles['task']}
				onClick={() => doneTask(item.id)}
				key={item.id}
				title={item.desc}
			>
				{item.isDone ? (
					<s>
						{item.name} - {dayjs(item.date).format('DD.MM.YYYY')} {item.time}
					</s>
				) : (
					<>
						{item.name} - {dayjs(item.date).format('DD.MM.YYYY')} {item.time}
					</>
				)}
				<button title='Удалить задачу' onClick={() => deleteTask(index)}>
					D
				</button>
			</li>
		))
	}

	return (
		<>
			<p>{sortType == 'today' ? 'Сегодня' : 'Всего'}</p>
			<ul>{allTaskElements(sortType)}</ul>
			{allTaskNotify[0] && <TaskNotify id={allTask[0].id} />}
		</>
	)
}
