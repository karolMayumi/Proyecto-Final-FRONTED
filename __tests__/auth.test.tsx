import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/lib/auth';
import { ReactNode } from 'react';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => '/',
}));

function TestComponent() {
  const { user, login, logout } = useAuth();
  return (
    <div>
      <div data-testid="user">{user ? `${user.name} (${user.role})` : 'null'}</div>
      <button data-testid="login-admin" onClick={() => { login('admin@test.com', 'x').catch(() => {}); }}>Login Admin</button>
      <button data-testid="login-estudiante" onClick={() => { login('estudiante@test.com', 'x').catch(() => {}); }}>Login Estudiante</button>
      <button data-testid="login-invalido" onClick={() => { login('x@x.com', 'x').catch(() => {}); }}>Login Invalido</button>
      <button data-testid="logout" onClick={logout}>Logout</button>
    </div>
  );
}

function renderWithAuth(ui: ReactNode) {
  return render(<AuthProvider>{ui}</AuthProvider>);
}

beforeEach(() => localStorage.clear());

test('1. estado inicial es null', () => {
  renderWithAuth(<TestComponent />);
  expect(screen.getByTestId('user').textContent).toBe('null');
});

test('2. login con admin guarda el usuario', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('Admin (administrador)'));
});

test('3. login con estudiante guarda el rol correcto', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-estudiante'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('Estudiante (estudiante)'));
});

test('4. login invalido no cambia el estado', async () => {
  renderWithAuth(<TestComponent />);
  const prev = screen.getByTestId('user').textContent;
  fireEvent.click(screen.getByTestId('login-invalido'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe(prev));
});

test('5. logout limpia el usuario', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).not.toBe('null'));
  fireEvent.click(screen.getByTestId('logout'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('null'));
});

test('6. datos persisten en localStorage tras login', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => {
    const stored = localStorage.getItem('auth_user');
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored!).role).toBe('administrador');
  });
});

test('7. logout remueve localStorage', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => expect(localStorage.getItem('auth_user')).not.toBeNull());
  fireEvent.click(screen.getByTestId('logout'));
  expect(localStorage.getItem('auth_user')).toBeNull();
});

test('8. login invalido no guarda en localStorage', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-invalido'));
  await waitFor(() => expect(localStorage.getItem('auth_user')).toBeNull());
});

test('9. login con otro rol no afecta sesion anterior si falla', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('Admin (administrador)'));
  const prevUser = screen.getByTestId('user').textContent;
  fireEvent.click(screen.getByTestId('login-invalido'));
  expect(screen.getByTestId('user').textContent).toBe(prevUser);
});

test('10. se puede alternar entre roles con login', async () => {
  renderWithAuth(<TestComponent />);
  fireEvent.click(screen.getByTestId('login-admin'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('Admin (administrador)'));
  fireEvent.click(screen.getByTestId('login-estudiante'));
  await waitFor(() => expect(screen.getByTestId('user').textContent).toBe('Estudiante (estudiante)'));
});
