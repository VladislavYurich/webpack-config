import React, { useState } from "react"
import classes from './App.module.scss'
import { Link, Outlet } from "react-router-dom"
import About from "@/pages/about/About"
import ShieldPNG from "@/assets/shield.png"
import Test from "@/assets/test.jpg"
import Ico from "@/assets/ico.svg"

//TREE SHAKING
function TODO() {
    TODO2()
}

function TODO2() {
    throw new Error()
}


export const App = () => {
    const [count, setCount] = useState<number>(0)

    const increament = () => {
        // setCount(count => count + 1)
        TODO()
    }
    // TODO('32111')

    // if (__PLATFORM__ === 'desktop') {
    //     return <div>ISdesktop</div>
    // }

    // if (__PLATFORM__ === 'mobile') {
    //     return <div>ISmobile</div>
    // }

    return (
        <div data-testid={'AppTestting'}>
            <h1>Platform={__PLATFORM__}</h1>
            <div>
                <img width={100} src={ShieldPNG} alt="" />
                <img width={100} src={Test} alt="" />
            </div>

            <div>
                <Ico width={100} height={100} fill={'red'} />
            </div>

            <Link to='/about'>About</Link>
            <Link to='/shop'>Shop</Link>
            <div className={classes.value}>{count}</div>
            <button className={classes.button} onClick={increament}><span>Increase</span></button>
            {/* <Outlet /> */}
            <About />
        </div>
    )
}
