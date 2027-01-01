import { ArrowUp } from "lucide-react"
import s from "./_buttonUp.module.scss"

function ButtonUp() {
    return (
        <div className={s.buttonUp}><button className={s.buttonUp_button}><ArrowUp /></button></div>
    );
}

export default ButtonUp;