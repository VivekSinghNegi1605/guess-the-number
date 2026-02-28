import { useState } from "react";

function App() {
  const [guessedNumber, setGuessedNumber] = useState(1);
  const [result, setResult] = useState(null);
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 101));

  const handleChange = (e) => {
    const value = e.target.value;

    if (value === "") return setGuessedNumber("");

    const numberValue = Number(value);
    if (numberValue >= 0 && numberValue <= 100) {
      setGuessedNumber(numberValue);
    }
  };

  const handleCheck = () => {
    if (guessedNumber === "") return;

    if (guessedNumber === target) {
      setResult("Right");
    } else {
      setResult(guessedNumber > target ? "Higher" : "Less");
    }
  };

  const handleReset = () => {
    setTarget(Math.floor(Math.random() * 101));
    setGuessedNumber(1);
    setResult(null);
  };

  return (
    <div className="my-[2vh] mx-[10vw] flex flex-col gap-4">
      <h2 className="text-center">Guess the number</h2>
      <p className="text-center">Guess between 0 - 100</p>

      <input
        type="number"
        min="0"
        max="100"
        className="border text-center py-1 rounded-[5px] w-2xs mx-auto"
        value={guessedNumber}
        onChange={handleChange}
      />

      <div className="flex gap-10 justify-center mt-2">
        <button
          className="border py-1 px-3 rounded-[5px]"
          onClick={handleReset}
        >
          Reset
        </button>
        <button
          className="border py-1 px-3 rounded-[5px] disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleCheck}
          disabled={guessedNumber === ""}
        >
          Check
        </button>
      </div>

      {result && (
        <p className="text-center mt-2">
          {result === "Right"
            ? `Your guess is ${result}!`
            : `Your guess is ${result} than the number`}
        </p>
      )}
    </div>
  );
}

export default App;
