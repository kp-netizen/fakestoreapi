import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/main.scss'
import App from './App.tsx'

// ReactDOM.createRoot(document.getElementById('root')!).render(
// 	<React.StrictMode>
// 		<App />
// 	</React.StrictMode>,
// )

import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		{/* <QueryClientProvider client={queryClient}> */}
		<BrowserRouter>
			<App />
		</BrowserRouter>
		{/* </QueryClientProvider> */}
	</React.StrictMode>
)