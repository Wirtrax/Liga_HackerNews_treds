import { useQuery } from "@tanstack/react-query";
import Avatar from "../../../shared/ui/avatar/avatar";
import ButtonUp from "../../../shared/ui/button/buttonUp/buttonUp";
import ButtonText from "../../../shared/ui/button/buttonText/buttonText";
import { ButtonTheme } from "../../../features/switch-theme";
import { Post } from "../../../widgets/post-card";
import { getFeedPosts } from "../model/queries";

function FeedPage() {
  const { data: posts, isPending, isError } = useQuery(getFeedPosts("topstories", 30));
  if (isPending) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка</p>;
  return (
    <main className="container">

      {posts?.map(post => (
        <Post
          key={post.id}
          {...post}
          avatar={<Avatar userName={post.by?.toUpperCase()} />}
        />
      ))}

      <ButtonTheme />
      <ButtonText text="Click me" />
      <ButtonUp />

    </main>
  )
}

export default FeedPage
