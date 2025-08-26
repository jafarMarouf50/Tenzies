import {useState, useRef, useEffect} from 'react'
import {nanoid} from 'nanoid'
import Die from "./component/Die.jsx";
import Confetti from 'react-confetti'

function App() {
    const [dice, setDice] = useState(() => generateAllNewDice());
    const buttonRef = useRef(null);

    const isWon = dice.every((die) => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)

    useEffect(() => {
        if (isWon) {
            buttonRef.current.focus()
        }
    }, [isWon])

    function generateAllNewDice() {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }));
    }

    function rollDice() {
        isWon ? setDice(generateAllNewDice()) : setDice(oldDice => (
            oldDice.map(die => (
                die.isHeld ? die : {...die, value: Math.floor(Math.random() * 6)}
            ))
        ))
    }

    function hold(id) {
        setDice(oldDice => (
            oldDice.map(die => (
                die.id === id ? {...die, isHeld: !die.isHeld} : die
            ))
        ))
    }

    const diceElements = dice.map((objectDice) => (
        <Die
            key={objectDice.id}
            value={objectDice.value}
            isHeld={objectDice.isHeld}
            hold={() => hold(objectDice.id)}
        />
    ))

    return (
        <div className="container text-center mt-5">

            {isWon && <Confetti/>}

            <div className="mb-4">
                <h1 className="fw-bold">🎲 Tenzies</h1>
                <p className="text-muted">
                    Roll until all dice are the same. Click each die to freeze it at its
                    current value between rolls.
                </p>
            </div>

            <div className="row g-3 justify-content-center mb-4">{diceElements}</div>

            <button
                className="btn btn-lg btn-dark shadow-sm px-4"
                onClick={rollDice}
                ref={buttonRef}
            >
                {isWon ? "New Game" : "Roll Dice"}
            </button>
        </div>
    );
}

export default App
