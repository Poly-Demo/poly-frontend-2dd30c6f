import { getTitle } from './data-access-title';

describe('getTitle', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the title from the API response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ title: 'PolyShopping' }),
      })
    );

    await expect(getTitle()).resolves.toBe('PolyShopping');
    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/title$/)
    );
  });

  it('throws when the response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500 })
    );

    await expect(getTitle()).rejects.toThrow('Failed to fetch title');
  });
});
