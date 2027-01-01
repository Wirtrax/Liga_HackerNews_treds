import s from './_bgArea.module.scss'

function BgArea({children}: {children: React.ReactNode}) {
    return (
        <div className={s.bgArea}>
            {children}
        </div>
    );
}

export default BgArea;