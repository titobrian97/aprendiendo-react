import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App() {

    const users = [
  {
    name: 'midudev',
    userName: 'midudev'
  },
  {
    name: 'reactjs',            
    userName: 'reactjs'
  },
  {
    name: 'vuejs',
    userName: 'vuejs'
  },
  {
    name: 'angular',
    userName: 'angular'
  }
] 

    return (
        <section className='App'>

            {users.map(({ name, userName }) => (
                <TwitterFollowCard key={userName} userName={userName} >
                    {name}
                </TwitterFollowCard>
            ))}
        </section>

    )
}

export default App;