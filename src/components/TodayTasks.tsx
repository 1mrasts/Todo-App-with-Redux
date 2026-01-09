import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '../app/store'
import { tasksSlice, type Task, type TaskId } from '../modules/tasks.slice'

export function TodayTasks() {
	const date = new Date()
	const today = fullDayToday()
	const allTask: Task[] = useAppSelector(
		tasksSlice.selectors.selectTasksByStore
	)
	const dispatch = useAppDispatch()

	function fullDayToday() {
		let month: number | string = date.getMonth() + 1
		let day: number | string = date.getDate()

		if (month <= 9) {
			month = `0${date.getMonth() + 1}`
		}
		if (day <= 9) {
			day = `0${date.getDate()}`
		}
		return `${date.getFullYear()}-${month}-${day}`
	}
	function doneTask(id: TaskId) {
		allTask.find(item => {
			if (item.id === id) {
				dispatch(tasksSlice.actions.completeTask({ id }))
			}
		})
	}

	return (
		<>
			<p>Сегодняшние задачи</p>
			<ul>
				{allTask
					.filter(item => {
						console.log(item.date, ' == ', today)
						return item.date == today
					})
					.map(item => (
						<li onClick={() => doneTask(item.id)} key={item.id}>
							{item.isDone ? (
								<s>
									{item.name} - {dayjs(item.date).format('DD.MM.YYYY')}
								</s>
							) : (
								<>
									{item.name} - {dayjs(item.date).format('DD.MM.YYYY')}
								</>
							)}
						</li>
					))}
			</ul>
		</>
	)
}
