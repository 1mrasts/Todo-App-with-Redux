import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { tasksSlice, type Task, type TaskId } from '../../modules/tasks.slice'
import { fullDayToday } from '../../utils/date'
import { TaskNotify } from '../TaskNotify/TaskNotify'
import styles from './Tasks.module.css'
import calendar from '/src/assets/Calendar.svg'
import calendarCheck from '/src/assets/Calendar_Check.svg'
import calendarDays from '/src/assets/Calendar_Days.svg'

export function Tasks({ sortType }: { sortType: string }) {
	const allTask: Task[] = useAppSelector(
		tasksSlice.selectors.selectTasksByStore,
	)
	const allTaskNotify = allTask.filter(item => item.isNotify == true)
	const date = new Date()
	const dispatch = useAppDispatch()

	function doneTask(id: TaskId) {
		const audio_done = new Audio('/src/assets/sounds/done.mp3')
		audio_done.play()
		dispatch(tasksSlice.actions.completeTask({ id }))
	}
	function deleteTask(index: number) {
		const audio_delete = new Audio('/src/assets/sounds/delete.mp3')
		audio_delete.play()
		dispatch(tasksSlice.actions.deleteTask({ index }))
	}

	const allTaskElements = (sortType: string) => {
		const today = fullDayToday(date)
		let filteredTasks: Task[] = allTask.filter(item => item.isDone != true)

		if (sortType == 'today') {
			filteredTasks = allTask.filter(item => item.date == today)
		} else if (sortType == 'archive') {
			filteredTasks = allTask.filter(item => item.isDone == true)
		}

		return filteredTasks.map((item, index) => (
			<li
				className={styles['task']}
				onClick={() => doneTask(item.id)}
				key={item.id}
				title={item.desc}
			>
				{item.isDone ? (
					<s>
						{item.name} | {dayjs(item.date).format('DD.MM.YYYY')} - {item.time}
					</s>
				) : (
					<>
						{item.name} | {dayjs(item.date).format('DD.MM.YYYY')} - {item.time}
					</>
				)}
				<button
					className={styles['input__deco']}
					title='Удалить задачу'
					onClick={() => deleteTask(index)}
				>
					D
				</button>
			</li>
		))
	}

	return (
		<div className={styles['task']}>
			<div className={styles['tasks__list']}>
				<div className={styles['task__title']}>
					{sortType == 'today' ? (
						<>
							<img src={calendar} />
							<span>Сегодня</span>
						</>
					) : sortType == 'archive' ? (
						<>
							<img src={calendarCheck} />
							<span>Выполненные</span>
						</>
					) : (
						<>
							<img src={calendarDays} />
							<span>Всего</span>
						</>
					)}
				</div>

				<ul>{allTaskElements(sortType)}</ul>
			</div>
			<div className={styles['notify__block']}>
				{allTaskNotify
					.filter(item => item.isDone != true)
					.map(item => (
						<TaskNotify key={item.id} id={item.id} />
					))}
			</div>
		</div>
	)
}
