// src/app/services/contact.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  date: Date;
  dob?: Date;                 // Date of Birth
  websiteType?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private messages: ContactForm[] = [];

  submitMessage(form: ContactForm): Promise<boolean> {
  this.messages.push(form);
  console.log('Contact form submitted:', form);
  return Promise.resolve(true);
}

getMessages(): Promise<ContactForm[]> {
  return Promise.resolve(this.messages);
}

}
