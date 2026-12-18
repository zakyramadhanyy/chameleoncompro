'use client';

import { useState, type FormEvent } from 'react';
import { MAIL } from '@/content/site';

// No backend yet: both forms open a pre-filled email. Swap `compose` for an API call when there is one.
const validEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
const compose = (subject: string, body: string) => {
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
const read = (form: HTMLFormElement) => {
  const data = new FormData(form);
  return (name: string) => String(data.get(name) ?? '').trim();
};

export function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const get = read(e.currentTarget);
    if (!get('name') || !validEmail(get('email'))) { setStatus('Please add your name and a valid email.'); return; }
    if (get('company')) return; // honeypot: only bots fill the hidden field
    if (!get('msg')) { setStatus('Please add a message.'); return; }
    compose(`${get('subject')}: ${get('name')}`, `${get('msg')}\n\n${get('name')}\n${get('email')}${get('phone') ? `\n${get('phone')}` : ''}`);
    setStatus('Your email app should open with the message ready to send.');
  };
  return (
    <form className="form fade-up" noValidate onSubmit={submit}>
      <div><label htmlFor="cf-name">Name</label><input id="cf-name" name="name" autoComplete="name" required /></div>
      <div><label htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" autoComplete="email" required /></div>
      <div>
        <label htmlFor="cf-subject">Subject</label>
        <select id="cf-subject" name="subject">
          {['General Inquiry', 'Partnership', 'Support'].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div><label htmlFor="cf-phone">Phone Number</label><input id="cf-phone" name="phone" type="tel" autoComplete="tel" /></div>
      <div><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" name="msg" rows={5} required /></div>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit">Send Message</button>
      <div className="ok" role="status">{status}</div>
    </form>
  );
}

export function NewsletterForm() {
  const [status, setStatus] = useState('');
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = read(e.currentTarget)('email');
    if (!validEmail(email)) { setStatus('Please enter a valid email.'); return; }
    compose('Newsletter subscription', `Please add ${email} to the Chameleon newsletter.`);
    setStatus('Your email app should open with the request ready to send.');
  };
  return (
    <form className="form newsletter fade-up" noValidate onSubmit={submit}>
      <div><label htmlFor="nl-email">Email</label><input id="nl-email" name="email" type="email" autoComplete="email" required /></div>
      <button type="submit">Subscribe</button>
      <div className="ok" role="status">{status}</div>
    </form>
  );
}
