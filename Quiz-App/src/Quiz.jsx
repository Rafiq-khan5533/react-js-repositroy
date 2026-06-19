import React, { useRef, useState } from 'react'
import question from './question'
import "./App.css"
function Quiz() {

  let [index, setIndex] = useState(0);
  const [ques, setQues] = useState(question[index])
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  let [result, setResult] = useState(false)

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);
  let option_array = [option1, option2, option3, option4]

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (ques.ans === ans) {
        e.target.classList.add("correct")
        setLock(true);
        setScore((prev) => prev + 1)
      }
      else {
        e.target.classList.add("wrong")
        setLock(true)
        option_array[ques.ans - 1].current.classList.add("correct")
      }
    }
  }
  function nextBtn() {
    if (lock === true) {
      if (index === question.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(++index)
      setQues(question[index])
      setLock(false)
      option_array.map((option) => {
        option.current.classList.remove('wrong')
        option.current.classList.remove('correct')
        return null
      })
    }
  }
  function reset() {
    setIndex(0)
    setQues(question[0])
    setScore(0);
    setLock(false);
    setResult(false)
  }
  return (
    <div className='w-full h-screen flex justify-center items-center '>
      <div className='flex flex-col justify-between items-center w-150 h-150 bg-gray-200 py-10'>
        <h1 className='text-3xl font-bold'>Quiz App</h1>
        {
          result ? <></> : <>
            <div>

              <h1>{index + 1} {ques.question}</h1>
              <ul className='flex flex-col '>
                <li ref={option1} onClick={(e) => checkAns(e, 1)} className={`border-1 rounded-md w-100 bg-gray-400 mt-2 p-2 hover:transition-200`}>{ques.option1}</li>
                <li ref={option2} onClick={(e) => checkAns(e, 2)} className={`border-1 rounded-md w-100 bg-gray-400 mt-2 p-2 hover:transition-200`}>{ques.option2}</li>
                <li ref={option3} onClick={(e) => checkAns(e, 3)} className={`border-1 rounded-md w-100 bg-gray-400 mt-2 p-2 hover:transition-200`}>{ques.option3}</li>
                <li ref={option4} onClick={(e) => checkAns(e, 4)} className={`border-1 rounded-md w-100 bg-gray-400 mt-2 p-2 hover:transition-200`}>{ques.option4}</li>
              </ul>
            </div>
            <button className='text-center bg-blue-700 py-2 px-4 rounded-lg' onClick={nextBtn}>Next</button>
            <h1 >{index + 1} of {question.length} question</h1>
          </>
        }
        {
          result ? <>
            <h2>You Scored {score} out of {question.length}</h2>
            <button onClick={reset} className='bg-blue-400 rounded py-2 px-4 text-xl font-bold '>Reset</button>
          </> :
            <></>
        }
      </div>
    </div>
  )
}

export default Quiz