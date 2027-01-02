import Button from "../button";
import s from "./_buttonText.module.scss";

function ButtonText({ text }: { text: string }) {
    return (<Button className={s.buttonText}><span className={s.buttonText__text}>{text}</span></Button>);
}

export default ButtonText;