import React, { useState } from "react"
import classes from './App.module.scss'

export const App = () => {
    const [count, setCount] = useState<number>(0)

    const increament = () => setCount(count => count + 1)

    return (
        <div>
            <div className={classes.value}>{count}</div>
            <button className={classes.button} onClick={increament}><span>Increase</span></button>
        </div>
    )
}
