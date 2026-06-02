import { useQuiz } from "../contexts/QuizContext";
import Options from "./Options";

export default function Question() {
  const { questions, index } = useQuiz();
  const question = questions[index];

  return (
    <div>
      <h4 className="question-text">{question.question}</h4>
      <Options question={question} />
    </div>
  );
}
