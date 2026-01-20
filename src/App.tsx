import { useState } from 'react'
import { Outlet } from 'react-router'
import { useAppDispatch, useAppSelector } from './app/store'
import note from './assets/Note.svg'
import { TaskBar } from './components/TaskBar'
import './index.css'
import { tasksSlice } from './modules/tasks.slice'
import { notifyAboutTask } from './utils/notify'
import styles from '/src/App.module.css'

function App() {
	const [isAdd, setIsAdd] = useState<boolean>(false)
	const [date, setDate] = useState<string>('')
	const [name, setName] = useState<string>('')
	const [desc, setDesc] = useState<string>('')
	const [time, setTime] = useState<string>('')

	const selector = useAppSelector(tasksSlice.selectors.selectTasksByStore)
	const dispatch = useAppDispatch()

	function toggleAddHandle(
		name: string,
		desc: string,
		date: string,
		time: string,
	) {
		const id = selector.length != 0 ? selector.length : 0

		if (isAdd === true && name.length !== 0 && date.length !== 0) {
			dispatch(tasksSlice.actions.createTask({ id, name, desc, date, time }))

			notifyAboutTask(dispatch, date, time, id, name, desc)
			resetAll()
		}
		setIsAdd(!isAdd)
	}

	function resetAll() {
		setDate('')
		setName('')
		setDesc('')
		setTime('')
	}
	return (
		<>
			<TaskBar />
			<div className={styles['tasks__block']}>
				<Outlet />
				<div className={styles['control__block']}>
					<button
						onClick={() => {
							toggleAddHandle(name, desc, date, time)
						}}
						className={styles['input__deco']}
					>
						<img src={note} />
						{isAdd ? (
							<span>Закончить напоминание</span>
						) : (
							<span>Новое напоминание</span>
						)}
					</button>
					{isAdd ? (
						<div className={styles['inputs__block']}>
							<div className={styles['inputs']}>
								<input
									onChange={e => setName(e.target.value)}
									placeholder='Имя задачи'
									className={styles['input__deco']}
								/>
								<input
									onChange={e => setDesc(e.target.value)}
									placeholder='Описание задачи'
									className={styles['input__deco']}
								/>
							</div>
							<div className={styles['inputs']}>
								<input
									type='date'
									onChange={e => setDate(e.target.value)}
									className={`${styles['input__deco']} ${styles['input__center']}`}
								/>
								<input
									type='time'
									onChange={e => setTime(e.target.value)}
									className={`${styles['input__deco']} ${styles['input__center']}`}
								/>
							</div>
						</div>
					) : null}
				</div>
			</div>
		</>
	)
}

export default App
