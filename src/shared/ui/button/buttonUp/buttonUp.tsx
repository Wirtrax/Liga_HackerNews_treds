import { ArrowUp } from "lucide-react"
import s from "./_buttonUp.module.scss"
import Button from "../../button/button"

function ButtonUp() {
    return (
        <div className={s.buttonUp}>
            <Button className={s.buttonUp__button}>
                <ArrowUp />
            </Button>
        </div>
    );
}

export default ButtonUp;