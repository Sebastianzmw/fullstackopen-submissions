const Part = ({name, exercises}) => {
  return (
    <p>{name} {exercises}</p>
  )
}

const Header = ({name}) => {
  return (
    <h2>{name}</h2>
  )
}

const Content = ({parts}) => {
  return (
    <div>
      {parts.map((part) =>
        <Part name={part.name} exercises={part.exercises} key={part.id}/>
      )}
    </div>
  )
}

const Total = ({parts}) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0)
  return (
    <strong>total of {total} exercises</strong>
  )
}

const Course = ({course}) => {
  return (
    <>
    <Header name={course.name}/>
    <Content parts={course.parts}/>
    <Total parts={course.parts}/>
    </>
  )
}

export default Course