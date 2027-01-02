import type { HackerNewsItem } from "../../../entities/item";
import BgArea from "../../../shared/ui/bgArea/bgArea";
import UserMeta from "../../../shared/ui/userMeta/UserMeta";
import { getWebSiteName } from "../../../shared/lib/getWebSiteName";
import ButtonComments from "./buttonComments/buttonComments";
import ButtonBookmark from "./buttonBookmark/buttonBookmark";
import s from "./_post.module.scss";

export type PostProps = HackerNewsItem & {
    avatar: React.ReactNode;
    isFavorite?: boolean;
    onToggleFavorite?: (id: number) => void;
    onOpenComments?: (id: number) => void;
};

function Post(item: PostProps) {
    const url = "url" in item ? item.url : undefined;
    const descendants = "descendants" in item ? item.descendants : undefined;

    return (
        <article className={s.post}>
            <BgArea>
                <div className={s.post__content}>
                    <UserMeta
                        author={item.by}
                        time={item.time}
                        avatar={item.avatar}
                    />

                    {"title" in item && item.title && (
                        <h3 className={s.post__title}>{item.title}</h3>
                    )}

                    <div className={s.post__sourceRow}>
                        {url ? (
                            <>
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={s.post__link}
                                >
                                    {getWebSiteName(url)}
                                </a>
                                <span className={s.post__dot}>·</span>
                            </>
                        ) : (
                            ""
                        )}
                        {"score" in item && item.score !== undefined && (


                            <span className={s.post__score}>{item.score} очков</span>

                        )}
                    </div>

                    <hr className={s.post__divider} />

                    <footer className={s.post__footer}>
                        <ButtonComments
                            count={descendants}
                            onClick={() => item.onOpenComments?.(item.id)}
                        />
                        <ButtonBookmark
                            isActive={Boolean(item.isFavorite)}
                            onClick={() => item.onToggleFavorite?.(item.id)}
                        />
                    </footer>
                </div>
            </BgArea>
        </article>
    );
}

export default Post;
