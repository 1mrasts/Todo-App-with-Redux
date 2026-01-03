import { createBrowserRouter } from 'react-router'
import App from '../App'
import { AllTasks } from '../components/AllTasks'
import { TodayTasks } from '../components/TodayTasks'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{
				path: 'all',
				element: <AllTasks />,
			},
			{
				path: 'today',
				element: <TodayTasks />,
			},
		],
	},
])
