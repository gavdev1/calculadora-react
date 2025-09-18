import { fireEvent, getByText, render } from '@testing-library/react'
import { Options } from '../../src/components/Options'

describe('Test in Options components', () => {
    let addNumber: jest.Mock;
    let container:  HTMLElement
    beforeEach(() => {
        addNumber = jest.fn()
        container = render(<Options addNumber={addNumber} span='1' value='7'  />).container;
    })
  test('should match with snapshot', () => expect(container).toMatchSnapshot());

  test('it should render value in UI', () => {
    const value = getByText(container, '7');
    expect(value).toBeInTheDocument();
  })

  test('should contain class "col-span-[1]"', () => {
    const col = 1 
    const value = getByText(container, '7');
    expect(value).toHaveClass(`col-span-[${col}]`)
  })

  test('should contain classes "bg-pink-700 text-white" if sign prop is true', () => {
    const { container } = render(<Options addNumber={addNumber} span='1' value='7' sign/>)
    const value = getByText(container, '7');
    expect(value).toHaveClass('bg-pink-700 text-white')
  })
  
  
  test('should addNumber call with when the user clicks in the button', () => {
    const btn = getByText(container, '7');
    fireEvent.click(btn)
    expect(addNumber).toHaveBeenCalled();
  })
  
})
