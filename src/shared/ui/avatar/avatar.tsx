import s from './_avatar.module.scss'

function Avatar({monograma}: {monograma: string}) {
    return ( 
        <div className={s.avatar}>
            <span>{monograma}</span>
        </div>
     );
}

export default Avatar;