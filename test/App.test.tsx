import { fireEvent, getByTestId, getByText, render } from '@testing-library/react'
import App from '../src/App'

describe('Test in Options components', () => {
    let container: HTMLElement;
    beforeEach(() => {
        container = render(<App />).container
    });

    test('should match with snapshot', () => expect(container).toMatchSnapshot());

    test('should add number when the user clicks in button', () => {
        const button7 = getByText(container, '7');
        fireEvent.click(button7);


        const result = getByTestId(container, 'result');
        expect(result.textContent).toBe('7');
    })


    test('should delete result when the user press button "C"', () => {
        const erase = getByText(container, 'C');
        const button7 = getByText(container, '7');

        fireEvent.click(button7);
        fireEvent.click(erase);

        const result = getByTestId(container, 'result');
        expect(result.textContent).toBe('0');
    })

    test('should delete last number when the user press button "←"', () => {
        const erase = getByText(container, '←');
        const button7 = getByText(container, '7');

        fireEvent.click(button7);
        fireEvent.click(button7);
        fireEvent.click(erase);

        const result = getByTestId(container, 'result');
        expect(result.textContent).toBe('7');
    })

    test('should calculate operation when the user press button "="', () => {
        const evaluate = getByText(container, '=');
        const button7 = getByText(container, '7');
        const add = getByText(container, '+');

        fireEvent.click(button7);
        fireEvent.click(add);
        fireEvent.click(button7);
        fireEvent.click(evaluate);

        const result = getByTestId(container, 'result');
        expect(result.textContent).toBe('14');
    })

    test('should not calculate operation is not valid', () => {
        const evaluate = getByText(container, '=');
        const button7 = getByText(container, '7');
        const add = getByText(container, '+');

        fireEvent.click(button7);
        fireEvent.click(add);
        fireEvent.click(evaluate);

        const result = getByTestId(container, 'result');
        expect(result.textContent).toBe('7+');
    })

    test('should be able to go back in history up to 3 times', () => {
        const evaluate = getByText(container, '=');
        const button7 = getByText(container, '7');
        const add = getByText(container, '+');
        const his = getByText(container, 'his');
        const result = getByTestId(container, 'result');

        fireEvent.click(button7)

        for (let i = 1; i < 4; i++) {
            const button = getByText(container, i)
            fireEvent.click(add)
            fireEvent.click(button)
            fireEvent.click(evaluate)

        }

        fireEvent.click(his)
        fireEvent.click(his)


        expect(result.textContent).toBe('10+3')
    })


    test('if it ends in a symbol, another symbol cannot be added.', () => {
        const result = getByTestId(container, 'result');
        const button7 = getByText(container, '7');
        const add = getByText(container, '+');

        result.textContent = '7+';

        fireEvent.click(button7)
        fireEvent.click(add)
        fireEvent.click(add)

        expect(result.textContent).toBe('7+')
    })

    test('should support operations with decimals', () => {
        const op = 7.1 + 7.1
        const result = getByTestId(container, 'result');
        const button7 = getByText(container, '7');
        const button1 = getByText(container, '1');
        const decimal = getByText(container, '.');
        const add = getByText(container, '+');
        const evaluate = getByText(container, '=');


        fireEvent.click(button7)
        fireEvent.click(decimal)
        fireEvent.click(button1)
        fireEvent.click(add)
        fireEvent.click(button7)
        fireEvent.click(decimal)
        fireEvent.click(button1)
        fireEvent.click(evaluate)

        expect(+result.textContent).toBe(op)

      
    })
    

    test('options should be rendered with the props passed to them. ', () => {
        const button7 = getByText(container, '7');
        const erase = getByText(container, 'C');
        const add = getByText(container, '+');

        expect(button7).toBeInTheDocument();
        expect(erase).toHaveClass('col-span-[2]');
        expect(add).toHaveClass('bg-pink-700 text-white');
    })


})