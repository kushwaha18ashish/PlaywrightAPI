import {test,expect} from '@playwright/test';

test("Test Get Call", async ({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    
    const responseBody = await response.body();
    //console.log(responseBody);

    const responseJson = await response.json();
    //console.log(responseJson);

    const resHeaders = response.headers();
    //console.log(resHeaders);

    const resHeadersArray = response.headersArray();
    //console.log(resHeadersArray);

    const resStatus = response.status();
    //console.log(resStatus);

    const resStatusText = response.statusText();
    //console.log(resStatusText);

    expect(resStatus).toBe(200);
    expect(resStatusText).toBe("OK");
    expect(response.ok()).toBeTruthy();
    expect(responseJson).toHaveProperty("userId", 1);
    expect(responseJson).toHaveProperty("id", 1);
    expect(responseJson).toHaveProperty("title", "sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
    expect(responseJson).toHaveProperty("body", "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto");
    expect(responseJson.body).toContain("quia et suscipit");

    

});