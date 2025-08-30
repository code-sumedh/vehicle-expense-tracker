import { render, screen } from '@testing-library/react';
import App from './App';

test('renders expense tracker heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/expense tracker/i);
  expect(linkElement).toBeInTheDocument();
});
