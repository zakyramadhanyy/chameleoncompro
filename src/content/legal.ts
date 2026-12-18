import { MAIL } from './site';
import type { LegalPage } from './types';

export const legal: Record<string, LegalPage> = {
  'privacy-policy': ['Privacy Policy', [
    ['Who we are', 'This website is operated by Chameleon, a digital studio based in Jakarta, Indonesia. This policy explains what personal data we collect through the website and how we use it.'],
    ['What we collect', 'We collect the details you send us through contact and newsletter forms, such as your name, email address and message, and basic analytics about how the website is used.'],
    ['How we use it', 'We use your details to reply to enquiries, send newsletters you have asked for, and improve the website. We do not sell your personal data.'],
    ['Your rights', 'You can ask us to access, correct or delete your personal data at any time by emailing ' + MAIL + '.'],
  ]],
  'cookie-policy': ['Cookie Policy', [
    ['What cookies are', 'Cookies are small text files stored on your device when you visit a website. They help the site work and let us understand how it is used.'],
    ['Cookies we use', 'We use essential cookies required for the website to function and, with your consent, analytics cookies that help us improve it.'],
    ['Managing cookies', 'You can block or delete cookies in your browser settings. Some parts of the website may not work as intended without essential cookies.'],
  ]],
  'terms-and-conditions': ['Terms & Conditions', [
    ['Using this website', 'By using this website you agree to these terms. The content is provided for general information and may change without notice.'],
    ['Intellectual property', 'Unless stated otherwise, the content, design and code of this website belong to Chameleon and may not be reused without permission.'],
    ['Liability', 'We take care to keep the website accurate and available, but we cannot guarantee it will always be error-free or uninterrupted.'],
    ['Contact', 'Questions about these terms can be sent to ' + MAIL + '.'],
  ]],
};
