import clsx from "clsx";
import Button from "../../../../shared/ui/button/button";
import { Bookmark } from "lucide-react";
import s from "./_buttonBookmark.module.scss";

export type BookmarkButtonProps = {
    isActive: boolean;
    onClick: () => void;
    className?: string;
};

function ButtonBookmark({ isActive, onClick, className }: BookmarkButtonProps) {
    return (
        <Button
            className={clsx(s.buttonBookmark, isActive && s["buttonBookmark--active"], className)}
            withBg={false}
            onClick={onClick}
        >
            <Bookmark
                size={16}
                className={s.buttonBookmark__icon}
                fill={isActive ? "currentColor" : "none"}
            />
        </Button>
    );
}

export default ButtonBookmark;
