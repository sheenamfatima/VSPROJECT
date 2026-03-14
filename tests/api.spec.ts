import {test, expect} from '@playwright/test';

test("API Testing", async ({request})=>{

   const response =  await request.post('https://rahulshettyacademy.com/api/ecom/auth/login',
    {
        data:
        {
           
           userEmail : "sheenam.fatima.91@gmail.com",
           userPassword : "Welcome@12345" 
        }
    });

    expect(response.status()).toBe(200);

    const responseBode = await response.json()
    
    expect(responseBode.message).toBe("Login Successfully")
    expect(responseBode.userId).toBeDefined();
})