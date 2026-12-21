import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CountriesPage } from './CountriesPage';

// /regulation/:code used to render a 2024 mock dataset. It now opens the real
// regulation map with that country selected.
function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/regulation" element={<CountriesPage />} />
        <Route path="/regulation/:code" element={<CountriesPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CountriesPage routing', () => {
  it('opens the country named in the URL, case-insensitively', () => {
    renderAt('/regulation/US');
    expect(screen.getByRole('heading', { level: 3, name: 'United States' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close details' })).toBeInTheDocument();
  });

  it('opens nothing on plain /regulation', () => {
    renderAt('/regulation');
    expect(screen.queryByRole('button', { name: 'Close details' })).toBeNull();
  });

  it('sends an unknown code back to the plain map', () => {
    renderAt('/regulation/zz');
    expect(screen.getByText('Regulatory Landscape')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close details' })).toBeNull();
  });
});
