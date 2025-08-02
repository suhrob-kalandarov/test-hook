import { useState } from "react"

const User = ({firstName, lastName, link}) => {
    const [counter, setCount] = useState(0)
    const [isLogin, setIsLogin] = useState(false)

    const onIncrement = () => {
        setCount(counter + 1)
    }

    const onDicrement = () => {
        if (counter === 0) return
        if (counter < 0) setCount(0)
        setCount(counter - 1)
    }

    const onRestart = () => {
        setCount(0)
    }

    const onLoginToggle = () => {
        setIsLogin(prevState => !prevState)
    }
    
    return (
        <div className="w-50 mx-auto">
            <div className="border p-3 mt-5">
                <h1>
                    Ismim = {firstName}
                </h1>
                <h1>
                    Sharifim - {lastName}
                </h1>
                <a href={link}> Link</a>
                <p className="text-center">{counter}</p>
                <div className="d-flex justify-content-center">
                    <button className="btn btn-success" onClick={onIncrement}>+</button>
                    <button className="btn btn-danger mx-2" onClick={onDicrement}>-</button>
                    <button className="btn btn-dark" onClick={onRestart}>0</button>
                </div>
                {isLogin ? <p className="text-center mt-3">LOGIN</p> :null}
                <div className='d-flex justify-content-center mt-3'>
                    <button onClick={onLoginToggle} className='btn btn-outline-primary'>
                        TOGGLE
                    </button>
                </div>
            </div>
        </div>
    )
}

const App = () => {
    return (
        <>
            <User firstName='Samar' lastName='Bahriddinov' link='youtube.com' />
            <User firstName='Omar' lastName='Abdulloh' link='goegle.com' />
        </>
    )
}

export default App