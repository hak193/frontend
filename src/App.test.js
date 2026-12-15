import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Diesel marketplace content', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /welcome to diesel's/i })).toBeInTheDocument();
  const linkElement = screen.getByRole('link', { name: /learn more/i });
  expect(linkElement).toBeInTheDocument();
});
