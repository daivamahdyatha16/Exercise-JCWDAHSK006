// import { Input } from '@base-ui/react'
import Header from './components/Header'
import InputToDo from './components/InputToDo'
import './App.css'
import ToDoList from './components/ListToDo'
import Footer from './components/Footer'

function App() {

  return (
    <main className="min-h-screen bg-gray-100">
    <Header />

    <div className="relative z-10 mx-auto -mt-32 w-full max-w-md space-y-4 px-4">
      
      <InputToDo />

      <div className="overflow-hidden rounded-lg bg-white shadow-lg">
        <ToDoList />
        <Footer />
      </div>
    </div>
  </main>
  )
}

export default App
