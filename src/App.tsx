import Layout from './components/Layout'
import Header from './components/Header'
import ConfessionForm from './components/ConfessionForm'
import ConfessionFeed from './components/ConfessionFeed'
import { useConfessions } from './hooks/useConfessions'

function App() {
  const { confessions, addConfession } = useConfessions()

  return (
    <Layout>
      <Header />
      <ConfessionForm onSubmit={addConfession} />
      <ConfessionFeed confessions={confessions} />
    </Layout>
  )
}

export default App
