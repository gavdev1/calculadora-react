interface OptionsProps {
    addNumber: (n: string) => void;
    sign?: boolean;
    span: string;
    value: string
}
export const Options = ({ addNumber, sign, span, value }: OptionsProps) => {
    return <button className={`p-4 font-bold text-2xl sm:text-4xl text-center rounded-2xl cursor-pointer col-span-[${span}] ${sign ? 'bg-pink-700 text-white' : 'bg-white'}`} onClick={() => addNumber(value)}>{value}</button>
}