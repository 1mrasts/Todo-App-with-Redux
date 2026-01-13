import { useAppSelector } from '../../app/store'
import { tasksSlice, type TaskId } from '../../modules/tasks.slice'
import styles from './TaskNotify.module.css'

type TaskNotifyProps = {
	id: TaskId
}

export function TaskNotify({ id }: TaskNotifyProps) {
	const task = useAppSelector(state =>
		tasksSlice.selectors.selectTaskById(state, id)
	)

	// TODO: Сделать функцию которая по нажатию на весь блок будет его скрывать
	return (
		<div className={styles['notify']}>
			<h5>
				{task.name} - {task.time}
			</h5>
		</div>
	)
}
