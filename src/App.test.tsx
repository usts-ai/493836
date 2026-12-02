import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders FluxChat brand', () => {
  const { container } = render(<App />);
  expect(container.textContent).toMatch(/FluxChat/);
});
