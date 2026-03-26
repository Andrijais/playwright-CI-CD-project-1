class Loginpage{
    constructor(page){
        this.page = page;
        this.Username = '#user-name';
        this.password ='#password';
        this.loginbtn = '#login-button';
    
    }
    async goto(){
        await this.page.goto('https://www.saucedemo.com/')
    }
async login(user, pass) {
    await this.page.fill(this.Username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginbtn);
  }
}

module.exports = {Loginpage};