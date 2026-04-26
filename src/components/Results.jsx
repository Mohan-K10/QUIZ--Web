import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"

const Results = () => {
    const location = useLocation()
    const correctAnswers = location.state?.correctAnswers ?? 0
    const wrongAnswers = location.state?.wrongAnswers ?? 0
    console.log(location.state)
    const totalquestions = correctAnswers + wrongAnswers
    return (
        <>
            <div className="bg-red-200 px-30 flex flex-col items-center min-h-[90.4vh]">
                <div className="border-5 border-red-400 my-30 p-10 w-120 py-25 rounded-md">
                    <div className="flex flex-col gap-5 items-center">
                    <h1 className="text-3xl font-semibold text-red-600">RESULTS</h1>
                    <div className="">
                    <p className="font-medium text-2xl py-3 text-amber-900">Correct answers : {correctAnswers}</p>
                    <p className="font-medium text-2xl text-amber-900">Wrong answers : {wrongAnswers}</p>
                   
                    </div>
                        <Link className="bg-red-300 text-red-700 my-2 p-3 rounded-md
                        " to={'/'}>Go Back</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Results
