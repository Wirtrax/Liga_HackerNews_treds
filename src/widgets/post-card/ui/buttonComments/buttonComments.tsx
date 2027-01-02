import clsx from "clsx";
import Button from "../../../../shared/ui/button/button";
import { MessageSquare } from "lucide-react";
import s from "./_buttonComments.module.scss";

export type CommentsButtonProps = {
    count?: number;
    onClick?: () => void;
    className?: string;
};

function ButtonComments({ count, onClick, className }: CommentsButtonProps) {
    const hasComments = count !== undefined;

    return (
        <div className={s.buttonComments}>
            <Button
                className={clsx(s.buttonComments__button, className)}
                withBg={false}
                onClick={onClick}
            >
                <MessageSquare size={16} className={s.buttonComments__icon} />
                {hasComments ? (
                    <span className={s.buttonComments__count}>{count}</span>
                ) : (
                    <span className={s.buttonComments__empty}>Нет комментариев</span>
                )}
            </Button>
        </div>
    );
}

export default ButtonComments;
