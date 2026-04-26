const questions = [
  {
    id: 1,
    question: "What does useState return?",
    options: ["1. A value", "2. A function", "3. An array of [value, setter]", "4. An object"],
    answer: "3. An array of [value, setter]"
  },
  { 
    id: 2,
    question: "Which hook is used for side effects?",
    options: ["1. useState", "2. useEffect", "3. useRef", "4. useReducer"],
    answer: "2. useEffect"
  },
  {
    id: 3,
    question: "What is the purpose of the key prop in lists?",
    options: ["1. Styling elements", "2. Helps React identify changed items", "3. Passes data to child", "4. Triggers re-render"],
    answer: "2. Helps React identify changed items"
  },
  {
    id: 4,
    question: "How do you pass data from parent to child?",
    options: ["1. useContext", "2. useState", "3. Props", "4. useRef"],
    answer: "3. Props"
  },
  {
    id: 5,
    question: "What does useRef store?",
    options: ["1. State value", "2. A mutable value that persists without re-render", "3. Context", "4. A reducer"],
    answer: "2. A mutable value that persists without re-render"
  },
  {
    id: 6,
    question: "Which hook is best for complex state logic?",
    options: ["1. useState", "2. useEffect", "3. useReducer", "4. useCallback"],
    answer: "3. useReducer"
  },
  {
    id: 7,
    question: "What does the cleanup function in useEffect do?",
    options: ["1. Resets state", "2. Runs before next effect or unmount", "3. Fetches data", "4. Updates context"],
    answer: "2. Runs before next effect or unmount"
  },
  {
    id: 8,
    question: "How do you consume a context value?",
    options: ["1. useRef", "2. useState", "3. useContext", "4. useReducer"],
    answer: "3. useContext"
  },
  {
    id: 9,
    question: "What does React.memo do?",
    options: ["1. Memoizes a value", "2. Prevents re-render if props unchanged", "3. Creates a ref", "4. Manages state"],
    answer: "2. Prevents re-render if props unchanged"
  },
  {
    id: 10,
    question: "In React Router v6, which hook reads URL parameters?",
    options: ["1. useLocation", "2. useNavigate", "3. useParams", "4. useHistory"],
    answer: "3. useParams"
  }
]

export default questions