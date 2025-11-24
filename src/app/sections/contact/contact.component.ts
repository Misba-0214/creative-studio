import { Component } from '@angular/core';
import { ContactService, ContactForm } from '../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contact: ContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  date: new Date(),
  dob: undefined,
  websiteType: ''
};

  submitted: boolean = false;
  alertType: 'success' | 'danger' = 'success';
  alertMessage: string = '';

  websiteTypes = ['E-commerce', 'Portfolio', 'Blog', 'Corporate', 'Other']; // dropdown options

  constructor(private contactService: ContactService) {}

  submitForm() {
    // check required fields
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      this.alertType = 'danger';
      this.alertMessage = 'Please fill all required fields.';
      this.submitted = true;
      return;
    }

    // validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(this.contact.email)) {
      this.alertType = 'danger';
      this.alertMessage = 'Please enter a valid email address.';
      this.submitted = true;
      return;
    }

    this.contactService.submitMessage(this.contact).then(success => {
  if (success) {
    this.alertType = 'success';
    this.alertMessage = 'Message sent successfully!';
    this.submitted = true;

    this.contact = { name: '', email: '', subject: '', message: '', date: new Date() };
  }
});
  }
}
