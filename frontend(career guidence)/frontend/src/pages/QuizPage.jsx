import { useState } from "react";

export default function QuizPage() {
  const [syllabus, setSyllabus] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [result, setResult] = useState(null);

  // ✅ Generate quiz directly from backend
  const handleGenerate = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/generate_quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ syllabus }),
      });
      const data = await res.json();
      setQuiz(data);
      setUserAnswers({});
      setResult(null);
    } catch (err) {
      console.error("Error generating quiz:", err);
    }
  };

  // ✅ Evaluate quiz directly from backend
  const handleSubmit = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/evaluate_quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quiz, user_answers: userAnswers }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Error evaluating quiz:", err);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">📝 Quiz Generator</h1>

      {!quiz && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={syllabus}
            onChange={(e) => setSyllabus(e.target.value)}
            placeholder="Enter syllabus..."
            className="flex-1 p-2 border rounded-xl"
          />
          <button
            onClick={handleGenerate}
            className="bg-green-600 text-white px-4 py-2 rounded-xl"
          >
            Generate
          </button>
        </div>
      )}

      {quiz && (
        <div className="space-y-6">
          {quiz.questions.map((q, idx) => (
            <div key={idx} className="p-3 border rounded-xl bg-gray-50">
              <p className="font-semibold">
                {idx + 1}. {q.question}
              </p>
              <div className="mt-2 space-y-1">
                {q.options.map((opt, i) => (
                  <label key={i} className="block">
                    <input
                      type="radio"
                      name={`q-${idx}`}
                      value={opt}
                      checked={userAnswers[idx] === opt}
                      onChange={() =>
                        setUserAnswers({ ...userAnswers, [idx]: opt })
                      }
                    />
                    <span className="ml-2">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Submit Answers
          </button>
        </div>
      )}

      {result && (
        <div className="mt-6 p-4 border rounded-xl bg-gray-100">
          <h2 className="text-xl font-bold">📊 Results</h2>
          <p>
            Score: {result.score}% ({result.correct}/{result.total} correct)
          </p>
          <ul className="mt-2 space-y-2">
            {result.details.map((d, i) => (
              <li key={i} className="p-2 border rounded">
                <p>{d.question}</p>
                <p>
                  Your answer: {d.your_answer || "❌ Not answered"} {d.result}
                </p>
                <p>Correct: {d.correct_answer}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
