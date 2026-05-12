import React, { useState } from "react"
import classes from './App.module.scss'
import { Link, Outlet } from "react-router-dom"
import About from "@/pages/about/About"

export const App = () => {
    const [count, setCount] = useState<number>(0)

    const increament = () => setCount(count => count + 1)

    return (
        <div>
            <Link to='/about'>About</Link>
            <Link to='/shop'>Shop</Link>
            <div className={classes.value}>{count}</div>
            <button className={classes.button} onClick={increament}><span>Increase</span></button>
            {/* <Outlet /> */}
            <About />
        </div>
    )
}
