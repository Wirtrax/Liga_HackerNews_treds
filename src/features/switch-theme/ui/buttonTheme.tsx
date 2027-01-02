import { Sun, Moon } from "lucide-react"
import s from "./_buttonTheme.module.scss"
import Button from "../../../shared/ui/button/button"
import { useTheme } from "../model/useTheme"

function ButtonTheme() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className={s.buttonTheme}>
            <Button className={s.buttonTheme__button} onClick={toggleTheme}>
                {theme === 'dark' ? <Sun /> : <Moon />}
            </Button>
        </div>
    );
}

export default ButtonTheme;
