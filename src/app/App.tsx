import Avatar from "../shared/ui/avatar/avatar"
import BgArea from "../shared/ui/bgArea/bgArea"
import ButtonUp from "../shared/ui/button/buttonUp/buttonUp"

function App() {
  return (
    <main className="container">
      <BgArea>
        <Avatar monograma="B" />
        <Avatar monograma="B" />
        <Avatar monograma="B" />
        <Avatar monograma="B" />
        <Avatar monograma="B" />
      </BgArea>

      <ButtonUp />
    </main>
  )
}

export default App
