// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MaskedValue } from './MaskedValue.jsx';

describe('MaskedValue', () => {
  it('starts masked, and the full value is not in the page', () => {
    const { container } = render(<MaskedValue value="raka.demo@example.test" kind="email" label="Email" />);
    expect(screen.getByText('r***@e***.test')).toBeInTheDocument();
    expect(container).not.toHaveTextContent('raka.demo@example.test');
    expect(screen.getByRole('button', { name: 'Tampilkan Email' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows the value on request and hides it again', async () => {
    render(<MaskedValue value="raka_demo" kind="username" label="Nama pengguna" />);
    expect(screen.getByText('ra***o')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Tampilkan Nama pengguna' }));
    expect(screen.getByText('raka_demo')).toBeInTheDocument();
    const hide = screen.getByRole('button', { name: 'Sembunyikan Nama pengguna' });
    expect(hide).toHaveAttribute('aria-pressed', 'true');
    expect(hide).toHaveTextContent('Sembunyikan');
    await userEvent.click(hide);
    expect(screen.getByText('ra***o')).toBeInTheDocument();
  });

  it('is masked again when it is drawn again (nothing is remembered)', async () => {
    const { unmount } = render(<MaskedValue value="raka_demo" kind="username" label="Nama pengguna" />);
    await userEvent.click(screen.getByRole('button', { name: 'Tampilkan Nama pengguna' }));
    unmount();
    render(<MaskedValue value="raka_demo" kind="username" label="Nama pengguna" />);
    expect(screen.getByText('ra***o')).toBeInTheDocument();
  });

  it('has a button large enough to touch (44 px)', () => {
    render(<MaskedValue value="raka_demo" kind="username" label="Nama pengguna" />);
    expect(screen.getByRole('button').className).toMatch(/\bmin-h-11\b/);
  });
});
