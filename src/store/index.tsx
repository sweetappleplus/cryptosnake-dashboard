import { createStore, compose, combineReducers, applyMiddleware } from 'redux'

const composeEnhancers =
    typeof window === 'object' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        : compose

const rootRedusers = combineReducers({})

const store = createStore(rootRedusers, applyMiddleware(), composeEnhancers)

export default store
