import clsx from "clsx"
import s from "./_button.module.scss"

/** 
 * 
 * @param children - контент кнопки
 * @param className - дополнительные классы для кнопки (скругление углов по умолчанию не указано)
 * @param onClick - обработчик события клика по кнопке
 * @param withBg - флаг, указывающий, нужно ли применять фон к кнопке
 */
function Button({ children, className, onClick, withBg = true }: { children: React.ReactNode, className?: string, onClick?: () => void, withBg?: boolean }) {
    return (
        <button className={clsx(s.button, withBg && s["button--withBg"], className)} onClick={onClick}>
            {children}
        </button>
    );
}

export default Button;