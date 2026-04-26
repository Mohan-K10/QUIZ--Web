import React from 'react'
import questions from './Questions'
import { useReducer } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


const Questionslide = () => {


  const initialstate = {
    currentIndex: 0,
    answers: {},
    phase: "quiz"
  }

  function reducer(state, action) {
    switch (action.type) {
      case "NEXT_QUESTION":
        return { ...state, currentIndex: state.currentIndex + 1 }
      case "SELECT_ANSWER":
        return { ...state, 
          answers : {...state.answers ,[action.payload.id] : action.payload.answer} }
      case "PREV_QUESTION":
        if (state.currentIndex == 0) return state
        return { ...state, currentIndex: state.currentIndex - 1 }
      default:
        return state
    }
  }

  const [state, dispatch] = useReducer(reducer, initialstate)
  const current = questions[state.currentIndex]
  const isLAstquestion = state.currentIndex == questions.length - 1
  const selectedAnswer = state.answers[current.id]

  const correctAnswers = questions.filter((question)=>  {
    return state.answers[question.id] == question.answer
  }).length

  const wrongAnswers = questions.filter((question)=> {
    return state.answers[question.id] && state.answers[question.id] !== question.answer
  }).length

  // const wrongAnswers = questions.length - correctAnswers 
  const navigate = useNavigate()

  function handleSubmit() {
    navigate('/results', {
      state : {
        correctAnswers ,wrongAnswers,
      },
    })
  }

  return (
    <>
      <div className='px-50 my-40 flex justify-center'>
        <div className='flex flex-col gap-3 w-[50vw]'>
          <p className='font-sans font-semibold text-3xl px-3'>{current.question}</p>
          <div className=''>
            {current.options.map((option, i) => {
              return (
                <p className='my-5 py-3 px-8 bg-red-200 rounded-md text-2xl font-sans hover:bg-red-300'
                  onClick={() => { dispatch({ type: "SELECT_ANSWER", payload: {id: current.id , answer: option} }) }}
                  style={{
                    backgroundColor:
                      selectedAnswer === option 
                        ? option === current.answer
                          ? "rgba(255,102,102,1.000)" // red but change color or technique later
                           :"rgba(255,102,102,1.000)" // red
                        : ""
                  }}
                  key={i}>{option}</p>
              )
            })}
          </div>
          <div className='flex justify-between px-20'>
            <button className='bg-red-200 px-6 py-2 rounded-full font-semibold text-red-500' onClick={() => dispatch({ type: "PREV_QUESTION" })}>Back </button>

            {isLAstquestion ? (
              
              <button onClick={handleSubmit} className='bg-red-300 px-6 py-2 text-red-500 rounded-md font-semibold'>
                Submit
              </button>)

              :

              (<button className='bg-red-200 px-6 py-2 rounded-full font-semibold text-red-500' onClick={() => dispatch({ type: "NEXT_QUESTION" })} >Next</button>)
            }


          </div>
        </div>
      </div>
    </>
  )
}

export default Questionslide
