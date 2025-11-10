class LoginPage{
    elements = {
        usernameField:() => cy.xpath('//input[@id="page-login__tabs-number__input-number"]'),
        passwordField:() => cy.xpath('//input[@id="page-login__tabs-email__input-password"]'),
        SignInButton :() => cy.xpath('//button[@id="page-login__button-login"]')
    }

    InputUsername(username){
        this.elements.usernameField().type(username)
    }

    InputPassword(password){
        this.elements.passwordField().type(password)
    }

    ClickButtonSignIn(){
        this.elements.SignInButton().click()
    }
}

export default LoginPage