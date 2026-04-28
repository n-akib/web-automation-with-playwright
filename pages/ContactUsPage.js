const { BasePage } = require('./BasePage');

class ContactUsPage extends BasePage {
  constructor(page) {
    super(page);
    this.getInTouchHeader = page.getByText('Get In Touch');
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageInput = page.locator('#message');
    this.uploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successAlert = page.locator('.status.alert.alert-success');
  }

  async submitContactForm(data) {
    await this.fill(this.nameInput, data.name);
    await this.fill(this.emailInput, data.email);
    await this.fill(this.subjectInput, data.subject);
    await this.fill(this.messageInput, data.message);
    await this.uploadInput.setInputFiles(data.filePath);
    await this.click(this.submitButton);
  }
}

module.exports = {
  ContactUsPage
};
