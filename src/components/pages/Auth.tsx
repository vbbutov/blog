import { useState } from "react"

export const Auth = () => {
    const [login, setLogin] = useState({
        login: "",
        password: ""
    })
    return <form>
        <div>
            <label>Логин</label>
            <input></input>
        </div>
        <div>
            <label>Пароль</label>
            <input></input>
        </div>
    </form>
}