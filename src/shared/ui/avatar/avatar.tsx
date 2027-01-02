import s from './_avatar.module.scss'
import { getFirstLetters } from '../../lib/getFirstLetter'

function Avatar({ userName }: { userName: string | undefined }) {
    const monograma = userName ? getFirstLetters(userName) : "";
    return (
        <div className={s.avatar}>
            <span>{monograma}</span>
        </div>
    );
}

export default Avatar;