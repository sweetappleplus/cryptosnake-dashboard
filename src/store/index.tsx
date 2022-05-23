import { createStore, combineReducers, applyMiddleware } from 'redux'

const rootRedusers = combineReducers({})

const store = createStore(rootRedusers, applyMiddleware())

export default store
