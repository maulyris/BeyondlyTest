// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// import 'cypress-file-upload';
// require('cypress-downloadfile/lib/downloadFileCommand')
import 'cypress-file-upload';
require('cypress-downloadfile/lib/downloadFileCommand');
require('cy-verify-downloads').addCustomCommand();
import 'cypress-wait-until';
import 'cypress-file-upload';
import './commands';

Cypress.Commands.add('upload_file', (fileName, fileType = ' ', selector) => {
cy.get(selector).then(subject => {
cy.fixture(fileName, 'base64').then(content => {
const el = subject[0];
const testFile = new File([content], fileName, { type: fileType });
const dataTransfer = new DataTransfer();
dataTransfer.items.add(testFile);
el.files = dataTransfer.files;
});
});
});

Cypress.Commands.add('login', (username, password) =>{
    cy.session([username,password], ()=>
    {
        cy.visit('https://recruitment-staging-queenbee.paradev.io/')
        cy.xpath('//a[@href="/login"]').type(username)
        cy.xpath('//input[@id="password-field"]').type(password)
        cy.xpath('//button[@id="kt_login_signin_submit"]').click()
    })
    
})


Cypress.Commands.add('checkIfFileExists', (filePath) => {
    return cy.task('checkIfFileExists', filePath).then(fileExists => {
      return fileExists;
    });
  });
  
