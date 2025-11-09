import { useState } from 'react'

const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  const total = props.good + props.neutral + props.bad
  if (total == 0) return <p>No feedback given</p>

  const average = (props.good - props.bad) / total
  const positive = (props.good / total) * 100 + '%'

  return (
    <table>
      <tbody>
        <StatisticLine text={'good'} value={props.good}/>
        <StatisticLine text={'neutral'} value={props.neutral}/>
        <StatisticLine text={'bad'} value={props.bad}/>
        <StatisticLine text={'all'} value={total}/>
        <StatisticLine text={'average'} value={average}/>
        <StatisticLine text={'positive'} value={positive}/>
      </tbody>
    </table>
  )
}

const Button = (props) => {

  return (
    <button onClick={props.handleClick}>{props.text}</button>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
  <div>
    <h1>give feedback</h1>
    <Button handleClick={() => setGood(good + 1)} text={'good'}/>
    <Button handleClick={() => setNeutral(neutral + 1)} text={'neutral'}/>
    <Button handleClick={() => setBad(bad + 1)} text={'bad'}/>

    <h2>statistics</h2>
    <Statistics good={good} neutral={neutral} bad={bad}/>
  </div>
  )
}

export default App