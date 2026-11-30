import { useEffect, useState, MouseEventHandler, MouseEvent } from "react";
import useAsync from "./useAsync";
import { WordleBoard, Row, Keyboard } from "./wordle";

enum BOARD_SIZE {
  ROWS = 5,
  COLUMNS = 5,
}

enum GAME_STATE {
  IN_PROGRESS = "IN_PROGRESS",
  NO_MORE_GUESSES = "NO_MORE_GUESSES",
  GUESSED_CORRECTLY = "GUESSED_CORRECTLY",
}

enum LETTER_GUESS_STATE {
  CORRECT = "CORRECT",
  ABSENT = "ABSENT",
  PRESENT = "PRESENT",
  INDETERMINATE = "INDETERMINATE",
}

const INITIAL_BOARD_POSITION = [0, -1];

const KEYBOARD_LAYOUT = Object.freeze([
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Enter", "Z", "X", "C", "V", "B", "N", "M", "Backspace"],
]);

function KeyBoard({ keyPress }: { keyPress: MouseEventHandler }) {
  return (
    <Keyboard>
      {KEYBOARD_LAYOUT.map((keys) => {
        return (
          <div className="keys-row" key={keys.join()}>
            {keys.map((key) => (
              <div key={key} onClick={keyPress}>
                {key.toUpperCase()}
              </div>
            ))}
          </div>
        );
      })}
    </Keyboard>
  );
}

type WordOfTheDay = { word: string; puzzleNumber: number };
type ValidateWord = { validWord: boolean; word: string };

const fetchWordOfTheDay = async () => {
  const response = await fetch("https://words.dev-apis.com/word-of-the-day");
  const data: WordOfTheDay = await response.json();
  return data;
};

const validateWord = async (word: string) => {
  const response = await fetch("https://words.dev-apis.com/validate-word", {
    method: "POST",
    headers: {
      "content-type": "application/JSON",
    },
    body: JSON.stringify({
      word,
    }),
  });
  const data: ValidateWord = await response.json();
  return data;
};

function wordMap(word: string): Map<string, number> {
  const map = new Map();
  word.split("").forEach((char) => {
    if (map.has(char)) {
      map.set(char, map.get(char) + 1);
    } else {
      map.set(char, 1);
    }
  });

  return map;
}

function Wordle() {
  const { status, data, error, run } = useAsync<WordOfTheDay>();
  const {
    status: validWordStatus,
    data: validWordData,
    error: validWordError,
    run: validWordRun,
  } = useAsync<ValidateWord>();
  const INITIAL_BOARD_STATE = Object.freeze(
    Array.from({ length: BOARD_SIZE.ROWS }, () =>
      Array.from({ length: BOARD_SIZE.COLUMNS }, () => ({
        char: "",
        state: LETTER_GUESS_STATE.INDETERMINATE,
      }))
    )
  );
  const [board, setBoard] = useState(INITIAL_BOARD_STATE);
  const [currentPosition, setCurrentPosition] = useState(
    INITIAL_BOARD_POSITION
  );
  const [currentRow, currentColumn] = currentPosition;
  const [gameState, setGameState] = useState(GAME_STATE.IN_PROGRESS);
  const [isValidWord, setIsValidWord] = useState(true);

  useEffect(() => {
    const wordOfTheDayPromise = fetchWordOfTheDay();
    run(wordOfTheDayPromise);
  }, []);

  useEffect(() => {
    if (validWordData) {
      const { validWord } = validWordData;
      setIsValidWord(validWord);
      validWord && data?.word && crossCheckLetters(data.word);
    }
  }, [validWordData]);

  if (status === "fetching") {
    return <p>Loading...</p>;
  }

  if (status === "rejected") {
    return <p>Error Fetching New Word</p>;
  }

  function crossCheckLetters(wordOfTheDay: string) {
    const boardCopy = Array.from(board);
    const map = wordMap(wordOfTheDay);

    boardCopy[currentRow] = boardCopy[currentRow].map((column, index) => {
      const currentLetter = column.char.toLowerCase();
      const isCorrect = wordOfTheDay[index] === currentLetter;
      const isPresent = map.get(currentLetter);
      const charInWordMap = map.get(currentLetter);

      if (charInWordMap) {
        map.set(currentLetter, charInWordMap - 1);
      }

      if (isCorrect) {
        return {
          char: column.char,
          state: LETTER_GUESS_STATE.CORRECT,
        };
      } else if (isPresent) {
        return {
          char: column.char,
          state: LETTER_GUESS_STATE.PRESENT,
        };
      }

      return {
        char: column.char,
        state: LETTER_GUESS_STATE.ABSENT,
      };
    });

    setBoard(boardCopy);
    setCurrentPosition([currentRow + 1, -1]);
  }

  function resetGame() {
    setBoard(INITIAL_BOARD_STATE);
    setGameState(GAME_STATE.IN_PROGRESS);
    setCurrentPosition(INITIAL_BOARD_POSITION);
    setIsValidWord(true);
  }

  function updateNextSquare(squareValue: string) {
    if (currentColumn + 1 === BOARD_SIZE.ROWS) {
      return;
    }

    const boardCopy = Array.from(board);
    boardCopy[currentRow][currentColumn + 1].char = squareValue;
    setCurrentPosition([currentRow, currentColumn + 1]);
    setBoard(boardCopy);
  }

  function decreaseColumnPosition() {
    if (currentColumn === -1) {
      return;
    }

    setCurrentPosition(() => [currentRow, currentColumn - 1]);
  }

  function checkWord() {
    if (!data?.word) {
      throw new Error("the word of the day is not present");
    }

    const currentWord = board[currentRow].map((word) => word.char).join("");
    const { word: wordOfTheDay } = data;

    if (currentWord.length !== BOARD_SIZE.COLUMNS) {
      return false;
    }

    if (wordOfTheDay.toLowerCase() === currentWord.toLowerCase()) {
      // winner
      crossCheckLetters(wordOfTheDay);
      setGameState(GAME_STATE.GUESSED_CORRECTLY);
    } else {
      // check word validity
      const validateWordPromise = validateWord(currentWord);
      validWordRun(validateWordPromise);
    }

    // compare word to word map and set character state.
  }

  function updateBoard(squareValue: string) {
    const boardCopy = Array.from(board);
    switch (squareValue) {
      case "BACKSPACE": {
        if (currentColumn >= 0) {
          boardCopy[currentRow][currentColumn].char = "";
          decreaseColumnPosition();
          setBoard(boardCopy);
          setIsValidWord(true);
        }
        return;
      }
      case "ENTER": {
        // compare to answer
        // validate word
        // increase row position
        checkWord();
        return;
      }
      default: {
        updateNextSquare(squareValue);
        return;
      }
    }
  }

  function updateGameState() {
    if (
      currentPosition[0] === BOARD_SIZE.ROWS - 1 &&
      currentPosition[1] === BOARD_SIZE.COLUMNS - 1
    ) {
      setGameState(GAME_STATE.NO_MORE_GUESSES);
    }
  }

  function handleKeyBoardClick(e: MouseEvent) {
    if (gameState === GAME_STATE.IN_PROGRESS) {
      const { innerText: squareValue } = e.target as HTMLElement;
      updateBoard(squareValue);
    }
    updateGameState();
  }

  return (
    <>
      <WordleBoard
        className={`wordle ${
          gameState === GAME_STATE.GUESSED_CORRECTLY ? "winner" : ""
        }`}
      >
        <h1>Wordle Clone</h1>
        {gameState !== GAME_STATE.IN_PROGRESS && (
          <button className="reset-button" onClick={resetGame}>
            Reset
          </button>
        )}
        {!isValidWord && <p>Invalid Word</p>}
        {gameState === GAME_STATE.GUESSED_CORRECTLY && <p>You Win!!!</p>}
        {gameState === GAME_STATE.NO_MORE_GUESSES && (
          <p>You Lose the word was {data?.word.toUpperCase()}</p>
        )}
        {board.map((rows, rowIndex) => {
          return (
            <Row
              className={`row ${
                !isValidWord && rowIndex === currentRow ? "invalid" : ""
              } ${rowIndex === currentRow ? "active" : "inactive"} ${
                rowIndex < currentRow ? "complete" : ""
              }`}
              key={`row-${rowIndex}`}
            >
              {rows.map((row, colIndex) => (
                <div
                  key={`row-${rowIndex}-col-${colIndex}`}
                  data-index={`${rowIndex}-${colIndex}`}
                  className={board[rowIndex][colIndex].state.toLowerCase()}
                >
                  {board[rowIndex][colIndex].char}
                </div>
              ))}
            </Row>
          );
        })}
      </WordleBoard>
      <KeyBoard keyPress={handleKeyBoardClick} />
    </>
  );
}

export default Wordle;
