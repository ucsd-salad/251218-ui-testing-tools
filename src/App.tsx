import { InboxPage } from './containers/InboxPage'
import { FakeRequestsClient } from './services/requestsClient'
import './App.css'

const client = new FakeRequestsClient()

function App() {
  return <InboxPage client={client} />
}

export default App
