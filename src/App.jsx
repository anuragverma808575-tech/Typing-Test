import { useEffect, useRef, useState } from "react";

// Sentences for typing test
const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "React makes building UIs easier and faster.",
  "Practice typing daily to improve your speed.",
  "JavaScript is the language of the web.",
  "Typing tests are a fun way to challenge yourself.",
  "A journey of a thousand miles begins with a single step.",
  "Stay consistent and results will follow.",
  "Frontend development involves HTML, CSS, and JavaScript.",
  "Debugging is like being a detective in a crime movie.",
  "Typing fast is a skill that comes with practice.",
  "Clean code is better than clever code.",
  "The best way to learn coding is by building projects.",
  "Hard work beats talent when talent doesn't work hard.",
  "Don't repeat yourself, follow the DRY principle.",
  "Coding every day improves problem solving skills.",
  "A good developer never stops learning.",
  "Mistakes are proof you are trying.",
  "Version control with Git is essential for developers.",
  "A strong foundation leads to strong applications.",
  "Never give up, great things take time."
];

export default function App() {
  const [targetText, setTargetText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);

  const inputRef = useRef(null);

  // Pick random sentence at start
  useEffect(() => {
    startNewTest();
  }, []);

  // Timer logic
  useEffect(() => {
    let timerInterval;
    if (startTime && !endTime && timeLeft > 0) {
      timerInterval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    if (timeLeft === 0 && !result) {
      calculateResult(startTime, new Date(), true);
    }
    return () => clearInterval(timerInterval);
  
  }, [startTime, timeLeft, endTime, result]);

  // Start a new typing test
  const startNewTest = () => {
    const randomSentence =
      sentences[Math.floor(Math.random() * sentences.length)];
    setTargetText(randomSentence);
    setUserInput("");
    setStartTime(null);
    setEndTime(null);
    setResult(null);
    setTimeLeft(60);
    inputRef.current.focus();
  };

  // Handle typing
  const handleTyping = (e) => {
    const value = e.target.value;
    setUserInput(value);

    if (!startTime && value.length > 0) {
      setStartTime(new Date());
    }

  if (value === targetText) {
  const end = new Date();
  setEndTime(end);
  setTimeLeft(0); // stop the timer immediately
  calculateResult(startTime, end);
}
  };

  // Calculate results
  
  const calculateResult = (start, end, isTimeout = false) => {
    const timeTaken = (end - start) / 1000; // seconds
    const words = targetText.trim().split(" ").length;
    const speed = isTimeout ? 0 : Math.round((words / timeTaken) * 60);

    const correctChars = userInput
      .split("")
      .filter((ch, i) => ch === targetText[i]).length;
    const accuracy = Math.round((correctChars / targetText.length) * 100);

    const testResult = {
      speed,
      accuracy,
      time: isTimeout ? 60 : timeTaken.toFixed(2)
    };

    setResult(testResult);
    setHistory((prev) => [testResult, ...prev]);
  };

  // Highlight text
  const getHighlightedText = () =>
    targetText.split("").map((char, index) => {
      const typedChar = userInput[index];
      let className = "";
      if (typedChar === undefined) className = "";
      else if (typedChar === char) className = "text-green-500";
      else className = "text-red-500";

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Typing Speed Tester</h1>

      {/* Timer */}
      <p className="text-lg mb-4 bg-gray-800 px-4 py-2 rounded-lg">
        ⏳ Time Left: <span className="font-bold">{timeLeft}s</span>
      </p>

      {/* Typing Test Area */}
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg max-w-2xl w-full">
        <p className="text-lg mb-4">{getHighlightedText()}</p>

        <textarea
          ref={inputRef}
          className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Start typing here..."
          value={userInput}
          onChange={handleTyping}
          disabled={result || timeLeft === 0}
        />

        {result ? (
          <div className="mt-6 bg-gray-700 p-4 rounded-lg">
            <p className="mb-2">⚡ <b>Speed:</b> {result.speed} WPM</p>
            <p className="mb-2">🎯 <b>Accuracy:</b> {result.accuracy}%</p>
            <p className="mb-4">⏳ <b>Time Taken:</b> {result.time} seconds</p>
            <button
              onClick={startNewTest}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
            >
              🔄 Try Again
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-400 mt-4">
            Start typing the above sentence to test your speed.
          </p>
        )}
      </div>

      {/* Past Results */}

      {history.length > 0 && (
        <div className="mt-8 bg-gray-800 p-4 rounded-xl shadow-lg max-w-2xl w-full">
          <h3 className="text-xl mb-3">📜 Past Results</h3>
          <ul className="space-y-2">
            {history.map((res, index) => (
              <li
                key={index}
                className="bg-gray-700 p-3 rounded-lg text-sm flex justify-between"
              >
                <span>#{index + 1}</span>
                <span>⚡ {res.speed} WPM</span>
                <span>🎯 {res.accuracy}%</span>
                <span>⏳ {res.time}s</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
