import { formatDate } from './index';

describe('formatDate', () => {
    test('formata datas sem deslocamento de fuso', () => {
        expect(formatDate('2024-01-02', '/')).toBe('02/01/2024');
        expect(formatDate('2024-01-02T00:00:00Z')).toBe('2024-01-02');
    });
    test('retorna vazio para datas ausentes ou inválidas', () => {
        expect(formatDate(null, '/')).toBe('');
        expect(formatDate('2023-02-29', '/')).toBe('');
        expect(formatDate('inválida', '/')).toBe('');
    });
});
