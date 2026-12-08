jest.mock('axios', () => ({ create: () => ({ interceptors: { request: { use: jest.fn() } } }) }));
import { adicionarToken, storageKey } from './api';

afterEach(() => sessionStorage.clear());

test('inclui token de sessão no cabeçalho', () => {
    sessionStorage.setItem(storageKey, 'token-exemplo');
    const config = adicionarToken({ headers: {} });
    expect(config.headers.Authorization).toBe('Bearer token-exemplo');
});

test('não adiciona autorização sem sessão', () => {
    expect(adicionarToken({ headers: {} }).headers.Authorization).toBeUndefined();
});
