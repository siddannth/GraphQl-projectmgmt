import  Header  from './components/Header.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Project from './pages/Project.jsx'
import {ApolloProvider , ApolloClient , InMemoryCache} from '@apollo/client'
import { BrowserRouter as Router , Route , Routes } from 'react-router-dom'


const client = new ApolloClient({
  uri: 'http://localhost:5000/graphql',
  cache: new InMemoryCache()
})


function App() {
  

  return (
    <>
    <ApolloProvider client={client}>
      <Router>
    <Header/>
    <div className='container'>
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="*" element={<NotFound/>} />
         <Route path="/projects/:id" element={<Project/>} />

      </Routes>


    </div>
   </Router>
</ApolloProvider>
     
    </>
  )
}

export default App
