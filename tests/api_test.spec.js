import { test, expect } from '@playwright/test';

test('API DELETE Request', async ({ request }) => {

    const response = await request.delete('https://httpbin.org/status/204');

    expect(response.status()).toBe(204);

    // 204 responses have no body, so don't try to parse JSON
    console.log('Delete successful - no content returned');
})


test('API PUT Request', async ({ request }) => {

    const response = await request.put('https://httpbin.org/put', {
        data: {
            name: 'Daniel Szocs',
            job: 'QA Engineer'
        }
    });

    expect(response.status()).toBe(200);

    const text = await response.text();

    expect(text).toContain('Szocs');

    console.log(await response.json());

})

test('API POST Request', async ({ request }) => {

    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: {
            name: 'Daniel Szocs',
            job: 'QA Engineer'
        }
    });

    expect(response.status()).toBe(201);

    const text = await response.text();

    expect(text).toContain('Szocs');

    console.log(await response.json());

})

test('API GET Request', async ({ request }) => {
    const response = await request.get('https://httpbin.org/json');

    expect(response.status()).toBe(200);

    const text = await response.text();

    expect(text).toContain('WonderWidgets!');

    console.log(await response.json());
});