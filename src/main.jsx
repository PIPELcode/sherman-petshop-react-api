import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { GlobalStyles } from './styles/GlobalStyles.js'
import { Provider } from "react-redux"
import { persistor, store } from "./redux/store.js"
import { PersistGate } from 'redux-persist/integration/react'
import { StrictMode } from 'react'

createRoot(document.getElementById('root')).render(
  <>
  <StrictMode>
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <GlobalStyles/>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>
  </>,
)
