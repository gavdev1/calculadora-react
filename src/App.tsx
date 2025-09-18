import { useState } from "react"
import { Options } from "./components/Options"
import { options, symbols } from "./data/options"
import { Parser } from "expr-eval";

const parser = new Parser();
function App() {
  const [result, setResult] = useState('0');
  const [currentHistory, setCurrentHistory] = useState(0);
  const [history, setHistory] = useState<string[]>([]);

  const addNumber = (n: string) => {
    const isValidOperation = result.length >= 1;
    const endSymbol = symbols.includes(result[result.length - 1])

    if (n === 'C') {
      setResult('0')
      return
    }

    if (n === '←') {
      setResult(result.substring(0, result.length - 1))
      return
    }

    if (n === '=' && isValidOperation && !endSymbol) {
      const op = result.replaceAll('X', '*');
      addHistory();
      setResult(String(parser.evaluate(op)));
      return
    }

    if (n === 'his') {
      currentHistory >= 3 && setCurrentHistory(0);
      setResult(history[currentHistory] ?? '0');
      setCurrentHistory(0)
      return;
    }

    if (result === '0' && n !== '.') {
      setResult(n);
      return;
    }


    if (!endSymbol && isValidOperation) {
      setResult(result + n);
      return;
    }

    if (isNaN(+n)) return


    setResult(result + n)
  }

  const addHistory = () => {
    const newHistory = [result, ...history].slice(0, 3);
    setHistory(newHistory);
  }


  return (
    <div className="max-w-2xl w-11/12 mx-auto mt-20 p-4 bg-calculator grid grid-cols-4 gap-4 rounded-2xl [backdrop-filter: blur(10px);]" >
      <div className="p-4 font-bold text-4xl text-right bg-white col-span-4 rounded-2xl min-h-20"><span data-testid='result'>{result}</span></div>
      {
        options.map(o => <Options key={o.option} value={o.option} span={o.span} sign={o.sign} addNumber={addNumber} />)
      }
    </div>
  )
}

export default App
