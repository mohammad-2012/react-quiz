import { useQuiz } from "../contexts/QuizContext";

export default function StartScreen() {
  const { numQuestions, dispatch } = useQuiz();

  return (
    <div className="start">
      <h4>Welcome to The React Quiz!</h4>

      <h3>
        <span className="num-length">{numQuestions}</span> question to test your
        React mastery
      </h3>

      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Let's Start 🎯
      </button>
    </div>
  );
}
