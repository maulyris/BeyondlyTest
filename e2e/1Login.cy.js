import LoginPage from "../Pages/Login"
let login = new LoginPage

describe('Menu Login',() =>
{
    beforeEach('Link Recruitment',()=>{
        cy.visit ('https://recruitment-staging-queenbee.paradev.io/')
        cy.viewport(1280, 720)
    })

   it('TC_1.1 Gagal login dengan mengisi invalid user', () =>{
        login.InputUsername('TestHrd')
        login.InputPassword('hrd12@')
        login.ClickButtonSignIn()
        cy.xpath('//p[contains(text(), "Nomor telepon atau password salah")]').should('be.visible',{ timeout: 10000 } )
    })

  
 it('TC_1.2 Gagal login dengan mengosomngkan username', () =>{
        cy.xpath('//input[@id="page-login__tabs-number__input-number"]').clear()
        login.InputPassword('Test Salah Password')
        login.ClickButtonSignIn()
         cy.xpath('//p[contains(text(), "Mohon lengkapi password kamu")]').should('be.visible')
    })

    
    it('TC_1.6 Berhasil login dengan mengisi valid username dan password', () =>{
        login.InputUsername('088222043052')
        login.InputPassword('Maulida250502!')
        login.ClickButtonSignIn()
        cy.xpath('//img[contains(@class, "img-fluid")]').should ('be.visible',{ timeout: 10000 })
    })
})