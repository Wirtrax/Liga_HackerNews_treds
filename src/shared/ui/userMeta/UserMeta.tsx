import { useMemo } from "react";
import clsx from "clsx";
import { getReleaseDate } from "../../lib/getReleaseDate";
import s from "./_userMeta.module.scss";

export type UserMetaProps = {
    author?: string;
    time?: number;
    avatar: React.ReactNode;
    dateText?: string;
    size?: "sm" | "md";
    className?: string;
};

function UserMeta({ author, time, avatar, dateText, size = "md", className }: UserMetaProps) {
    const releaseDate = useMemo(
        () => (dateText ? dateText : time ? getReleaseDate(time) : ""),
        [dateText, time]
    );

    return (
        <header className={clsx(s.userMeta, s[`userMeta--size-${size}`], className)}>
            <div className={s.userMeta__avatar}>{avatar}</div>
            <div className={s.userMeta__info}>
                {author && <span className={s.userMeta__author}>{author}</span>}
                {releaseDate && <span className={s.userMeta__date}>{releaseDate}</span>}
            </div>
        </header>
    );
}

export default UserMeta;