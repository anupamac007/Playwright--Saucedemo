const{test}=require('@playwright/test')//importing playwright test runner
const{LoginPage}=require('../pages/Loginpage')//importing page object class
const logindata=require('../test-data/logindata.json')//importing json test data
//for each loop with ref user 
for(const user of logindata.users){

    test(`Login test for sauce lab ${user.username}`, async ({page}) => {
        
         const loginobj = new LoginPage(page);//Creating object for loginpage class

         await loginobj.goToLoginPage();//First method called by means of object

         await loginobj.login(user.username,user.password);//second method called and parameters passed

         await loginobj.validatetitle();//third method




});
}


