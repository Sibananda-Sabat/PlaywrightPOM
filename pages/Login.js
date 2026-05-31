export class LoginPage {
  constructor(page) {
    this.page = page;
    this.userNameTextBox = page.getByRole("textbox", { name: "Username" });
    this.passwordTextBox = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: " Login" });
  }

  enterURL = async(pageURL)=>{
    await this.page.goto(pageURL);
  }
  
  enterUsername = async (userName) => {
    await this.userNameTextBox.fill(userName);
  };

  enterPassword = async (password) => {
    await this.passwordTextBox.fill(password);
  };

  clickLogin = async () => {
    await this.loginButton.click();
  };
}
