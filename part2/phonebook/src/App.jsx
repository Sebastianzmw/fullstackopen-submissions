import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')
  const [notification, setNotification] = useState(null)

  const showMessage = (notification) => {
    setNotification(notification)
    setTimeout(() => setNotification(null), 5000)
  }
  useEffect(() => {
    personService
      .getAll()
      .then(res => {setPersons(res.data)})
      .catch(error => showMessage({ message: error.response.data.error, type: 'error' }))
  }, [])

  const handleDelete = (personToDelete) => {
    const confirmDelete = window.confirm(`Delete ${personToDelete.name}?`)

    if(confirmDelete){
      personService.remove(personToDelete.id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== personToDelete.id))
          showMessage({
            message: `Deleted ${personToDelete.name}`,
            type: 'success'
          })
        })
        .catch(error => {
          console.error('Error deleting person', error)
          setPersons(persons.filter(person => person.id !== personToDelete.id))
          showMessage({
            message: `Information of ${personToDelete.name} has already been removed`,
            type: 'error'
          })
        })
    }
  }
  const addName = (event) => {
    event.preventDefault()
    const existName = persons.find(person => person.name === newName)

    if (!existName) {
      const personObject = {
        name: newName,
        number: newNumber
      }
      personService.create(personObject).then(res => {
          setPersons(persons.concat(res.data))
          setNewName('')
          setNewNumber('')
          showMessage({
            message: `Added ${newName}`,
            type: 'success'
          })
        })
    } else {
      const confirmUpdate = window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)

      if(confirmUpdate) {
        const changedPerson = {...existName, number: newNumber}

        personService.update(existName.id, changedPerson)
          .then(res => {
            setPersons(persons.map(person =>
              person.id !== existName.id ? person : res.data
            ))
            setNewName('')
            setNewNumber('')
            showMessage({
              message: `Updated ${existName.name}`,
              type: 'success'
            })
          })
          .catch(error => {
            console.error("Error updating person:", error)
            setPersons(persons.filter(p => p.id !== existName.id))
            showMessage({
              message: `Information of ${existName.name} was already removed from server`,
              type: 'error'
            })
          })
      }
    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilter = (event) => {
    setNewFilter(event.target.value)
  }

  const nameToShow = persons.filter(person => 
    person.name.toLowerCase().includes(newFilter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
        <Notification notification={notification} />
        <Filter value={newFilter} onChange={handleFilter}/>

      <h3>add a new</h3>
        <PersonForm 
        onSubmit={addName}
        newName={newName}
        newNumber={newNumber}
        handleNameChange={handleNameChange}
        handleNumberChange={handleNumberChange}/>

      <h3>Numbers</h3>
        <Persons persons={nameToShow} handleDelete={handleDelete}/>
    </div>
  )
}

export default App
