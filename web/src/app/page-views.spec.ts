import { pageView } from './page-views';

describe('pageView', () => {
  const live = 'https://black-ocean-0bdd15410.8.azurestaticapps.net';

  function fakeWindow(url: string, referrer = '', globalPrivacyControl = false) {
    return {
      location: new URL(url),
      navigator: { globalPrivacyControl },
      document: { referrer },
    } as unknown as Window;
  }

  it('sends the page and the linking site, and nothing that identifies the visitor', () => {
    const body = pageView(
      fakeWindow(`${live}/ro/#teaching`, 'https://www.linkedin.com/in/someone/'),
      new Date(Date.UTC(2026, 11, 9)),
    );

    const [item] = JSON.parse(body!);
    expect(item.data).toEqual({
      baseType: 'PageviewData',
      baseData: {
        ver: 2,
        name: '/ro/',
        url: `${live}/ro/`,
        properties: { referrer: 'https://www.linkedin.com' },
      },
    });
    expect(Object.keys(item.tags)).toEqual(['ai.operation.name']);
  });

  it('leaves out links within the site', () => {
    const [item] = JSON.parse(pageView(fakeWindow(`${live}/`, `${live}/ro/`))!);

    expect(item.data.baseData.properties).toEqual({});
  });

  it('counts nothing outside the live site or with Global Privacy Control', () => {
    expect(
      pageView(fakeWindow('https://black-ocean-0bdd15410-7.centralus.8.azurestaticapps.net/')),
    ).toBeNull();
    expect(pageView(fakeWindow('http://localhost:4200/'))).toBeNull();
    expect(pageView(fakeWindow(`${live}/`, '', true))).toBeNull();
  });
});
