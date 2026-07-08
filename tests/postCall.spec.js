import { test, expect } from '@playwright/test'

test("POST Api Call with Token", async function ({ request }) {

    const authData = {
        "username": "admin",
        "password": "password123"
    }

    const response = await request.post("https://restful-booker.herokuapp.com/auth", {
        headers: { "Content-Type": "application/json" },
        data: authData
    })
    console.log(response.status());
    console.log(await response.json());

    expect(await response.json()).not.toBeNull();

})

test("POST Api Call with Booking", async function ({ request }) {

    const bookingData = {
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }

    const response = await request.post("https://restful-booker.herokuapp.com/booking", {
        headers: { "Content-Type": "application/json" },
        data: bookingData
    })
    console.log(response.status());
    const responseData = await response.json();

    console.log(responseData);

    expect(responseData).not.toBeNull();
    expect(responseData.bookingid).not.toBeNull();
    console.log(responseData.bookingid);
    expect(responseData.booking.firstname).toBe(bookingData.firstname);
    expect(responseData.booking.lastname).toBe(bookingData.lastname);
    expect(responseData.booking.totalprice).toBe(bookingData.totalprice);
    expect(responseData.booking.depositpaid).toBe(bookingData.depositpaid);
    expect(responseData.booking.bookingdates.checkin).toBe(bookingData.bookingdates.checkin);
    expect(responseData.booking.bookingdates.checkout).toBe(bookingData.bookingdates.checkout);
    expect(responseData.booking.additionalneeds).toBe(bookingData.additionalneeds);

})