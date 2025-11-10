import CheckOutPage from "../Pages/Checkout";


let checkout = new CheckOutPage();


const VALID_PHONE = '088222043052';
const VALID_PASSWORD = 'Maulida250502!';
const PROMO_CODE = 'QRP-TEST-123';
const QUANTITY_TO_ADD = 10; 

describe('E2E Checkout: Promo Validation', () => {
   
    beforeEach('Login dan Set Viewport', () => {
        cy.visit('https://recruitment-staging-queenbee.paradev.io/');
        cy.viewport(1280, 720);
        cy.login(VALID_PHONE, VALID_PASSWORD);
        cy.url().should('not.include', '/login');
    });

    it('TC_1.1 Verifikasi Promo Pengiriman Berhasil Diterapkan (Code: QRP-TEST-123)', () => {
        
        cy.log('**Langkah 1: Cari Produk Wajib ("collagen")**');
        
        
        checkout.clickSearchButton();
        
        
        checkout.inputAndSubmitSearch('collagen'); 
        cy.url().should('include', '/search?q=collagen');

        cy.log(`**Langkah 2: Memenuhi Syarat Promo (Kuantitas ${QUANTITY_TO_ADD})**`);
        
     
        Cypress._.times(QUANTITY_TO_ADD, () => {
            checkout.clickCollagenDrinkAddToCartButton();
        });
        cy.log('**Langkah 3: Menuju Keranjang dan Menerapkan Kode Promo**');
        checkout.clickCartIcon();
        cy.url().should('include', '/cart');

        checkout.inputPromoCode(PROMO_CODE);
      
        cy.log('Verifikasi: Biaya pengiriman di Keranjang menjadi Rp 0');
        
        cy.get('#shipping-fee-display') 
            .should('be.visible')
            .and('contain', '0'); 
        cy.log('**Langkah 4: Lanjut ke Checkout (Alamat & Pengiriman)**');
        checkout.clickBeliSekarangButton(); 
        cy.url().should('include', '/checkout/shipping');
        checkout.selectNextDayShipping(); 
        checkout.selectJNEShipper();
        checkout.clickPilihPembayaranButton(); 
        cy.url().should('include', '/checkout/summary');
        cy.log('**Langkah 5: Verifikasi Biaya Akhir di Ringkasan Pesanan**');
        cy.get('#final-summary-shipping-fee') 
            .should('be.visible')
            .and('contain', '0');
        cy.log('Test Case Berhasil: Promo Pengiriman diterapkan dengan benar.');
        checkout.elements.BayarPesananButton().should('be.visible');
    });
});