import calculadoraLogo from "./assets/calculadoraLogo.png";
import Button from "./components/Button";
import Input from "./components/Input";
import ButtonClear from "./components/ButtonClear";
import History from "./components/History";
import { useState } from "react";
import { evaluate } from "mathjs";

function App() {
  //Estados
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  //Funciones

  //Función para sumar el input con validación de operadores
  const sumInputWithValidation = (value: string) => {
    const operators = ["+", "-", "*", "/"];
    const lastChar = input.slice(-1);

    const isOperator = operators.includes(value);
    const isLastCharOperator = operators.includes(lastChar);

    isLastCharOperator && isOperator
      ? setInput(input.slice(0, -1) + value)
      : setInput(input + value);
  };

  //Función para calcular el resultado
  const calculateResult = () => {
    try {
      const result = evaluate(input).toString();
      setHistory((prev) => [...prev, `${input} = ${result}`]);

      setInput(result);
    } catch (error) {
      setInput(input);
    }
  };

  const clearHistory = () => setHistory([]);

  //Render
  return (
    <div className="App justify-around bg-linear-to-r from-teal-100 to-teal-300 min-h-screen flex items-center">
      <div className="flex flex-col gap-2 p-3">
        <div className="flex justify-center items-center gap-2">
          <img
            src={calculadoraLogo}
            alt="Calculadora"
            className="rounded-lg shadow-lg w-8 h-10"
          />
          <h1 className="text-3xl font-bold text-emerald-900">Calculadora</h1>
        </div>
        <div className="flex flex-col gap-2 p-3 bg-white rounded-lg">
          <Input input={input} />
          <div className="fila flex gap-1 align-center justify-center">
            <Button value="1" handleButtonClick={sumInputWithValidation}>
              1
            </Button>
            <Button value="2" handleButtonClick={sumInputWithValidation}>
              2
            </Button>
            <Button value="3" handleButtonClick={sumInputWithValidation}>
              3
            </Button>
            <Button value="+" handleButtonClick={sumInputWithValidation}>
              +
            </Button>
          </div>
          <div className="fila flex gap-1 align-center justify-center">
            <Button value="4" handleButtonClick={sumInputWithValidation}>
              4
            </Button>
            <Button value="5" handleButtonClick={sumInputWithValidation}>
              5
            </Button>
            <Button value="6" handleButtonClick={sumInputWithValidation}>
              6
            </Button>
            <Button value="-" handleButtonClick={sumInputWithValidation}>
              -
            </Button>
          </div>
          <div className="fila flex gap-1 align-center justify-center">
            <Button value="7" handleButtonClick={sumInputWithValidation}>
              7
            </Button>
            <Button value="8" handleButtonClick={sumInputWithValidation}>
              8
            </Button>
            <Button value="9" handleButtonClick={sumInputWithValidation}>
              9
            </Button>
            <Button value="*" handleButtonClick={sumInputWithValidation}>
              *
            </Button>
          </div>
          <div className="fila flex gap-1 align-center justify-center">
            <Button value="0" handleButtonClick={sumInputWithValidation}>
              0
            </Button>
            <Button value="." handleButtonClick={sumInputWithValidation}>
              .
            </Button>
            <Button value="=" handleButtonClick={calculateResult}>
              =
            </Button>
            <Button value="/" handleButtonClick={sumInputWithValidation}>
              /
            </Button>
          </div>
          <div className="fila flex align-center justify-center">
            <ButtonClear handleButtonClick={() => setInput("")}>
              Clear
            </ButtonClear>
          </div>
        </div>
      </div>
      <div>
        <History history={history} clearHistory={clearHistory} />
      </div>
    </div>
  );
}

export default App;
