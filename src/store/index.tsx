import { createStore, compose, combineReducers, applyMiddleware } from 'redux'
import createSagaMiddleware from 'redux-saga'

const sagaMiddleware = createSagaMiddleware()

const composeEnhancers =
    typeof window === 'object' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        : compose

const rootRedusers = combineReducers({})

const store = createStore(
    rootRedusers,
    composeEnhancers(applyMiddleware(sagaMiddleware))
)

export default store
