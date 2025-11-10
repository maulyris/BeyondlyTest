
class CheckOutPage {
    elements={
        SearchButton :() => cy.get('(//div[@id="search-all-product"])[1]'),
        InputSearchButton:()=> cy.xpath('//input[@placeholder="Category"]'),
        CollagenDrinkAddToCartButton:()=> cy.get('(//p[@class="ButtonKeranjangQbee_add-to-cart-text__wDLxl"])[1]'),
        OtherProductAddToCartButton:()=> cy.get('//button[@class="chakra-button css-1fl8dwg"])[2]'),
        CartIcon:()=>cy.get('//div[@class="HeaderQbee_total-cart__Acy0A"]'),
        BeliSekarangButton:()=>cy.get('//button[@class="chakra-button css-sc8lxn"]'),
        PromoCodeInput:()=>cy.get('//p[text()="Masukkan kode atau pilih voucher"]'),
        PilihJasaPengiriman:()=>cy.get('//h[text()="Pilih layanan pengiriman"]'),
        NextDay:()=>cy.get('//p[text()="Next Day"]'),
        JNE:()=>cy.get('//p[text()="JNE"]'),
        PilihPembayaranButton:()=> cy.xpath("//button[text()='Pilih Pembayaran']"),
        TransferBank:()=> cy.get('//p[text()="Transfer Bank"]'),
        BCAVirtualAccount:()=> cy.get('//p[text()="BCA Virtual Account"]'),
        BayarPesananButton:()=> cy.xpath("//button[text()='Bayar Pesanan']"),
    }

    clickSearchButton() {
        return this.elements.SearchButton().click();
    }

    inputAndSubmitSearch(query = "collagen") {
        return this.elements.InputSearchButton().type(query).type('{enter}');
    }

    // --- FUNGSI KERANJANG/PRODUK ---

    clickCollagenDrinkAddToCartButton() {
        return this.elements.CollagenDrinkAddToCartButton().click();
    }

    clickOtherProductAddToCartButton() {
        
        return this.elements.OtherProductAddToCartButton().click();
    }
    
    clickCartIcon() {
      
        return this.elements.CartIcon().click();
    }

    clickBeliSekarangButton() {
        
        return this.elements.BeliSekarangButton().click();
    }
    
    // --- FUNGSI PROMO ---

    inputPromoCode(code) {
        // ASUMSI: PromoCodeInput mengarah ke input field.
        // Kita perlu berinteraksi dengan field input yang terkait dengan teks 'Masukkan kode...'
        return this.elements.PromoCodeInput().type(code);
    }

    // --- FUNGSI PENGIRIMAN (SHIPPING) ---

    // *Karena 'PilihJasaPengiriman' mungkin hanya label, kita tidak membuat aksi klik untuk itu.*

    selectNextDayShipping() {
        // Memilih opsi pengiriman 'Next Day'
        return this.elements.NextDay().click();
    }

    selectJNEShipper() {
        // Memilih kurir 'JNE'
        return this.elements.JNE().click();
    }
    
    // --- FUNGSI PEMBAYARAN (PAYMENT - Walaupun Excluded) ---

    clickPilihPembayaranButton() {
        // Mengklik tombol 'Pilih Pembayaran' untuk melanjutkan
        return this.elements.PilihPembayaranButton().click();
    }

    selectTransferBank() {
        // Memilih metode pembayaran 'Transfer Bank'
        return this.elements.TransferBank().click();
    }

    selectBCAVirtualAccount() {
        // Memilih bank 'BCA Virtual Account'
        return this.elements.BCAVirtualAccount().click();
    }

    clickBayarPesananButton() {
        // Mengklik tombol 'Bayar Pesanan'
        return this.elements.BayarPesananButton().click();
    }
}

export default CheckOutPage;