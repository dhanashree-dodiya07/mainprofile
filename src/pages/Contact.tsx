import { useState } from 'react';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import SlideUp from '../components/SlideUp';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function SectionHeading({ number, title, centered = false }: { number: string; title: string; centered?: boolean }) {
  return <div className={centered ? 'section-heading centered' : 'section-heading'}><span>{number}</span><h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>{title}</h2></div>;
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="contact-item"><span className="contact-icon">{icon}</span><span><small>{label}</small><strong>{value}</strong></span></div>;
}

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email: string): { isValid: boolean; error?: string } => {
    if (!email || email.trim() === '') {
      return { isValid: false, error: 'Email is required' };
    }
    
    if (!email.includes('@')) {
      return { isValid: false, error: 'Email must contain @ symbol' };
    }
    
    if (email.includes(' ')) {
      return { isValid: false, error: 'Email cannot contain spaces' };
    }
    
    const parts = email.split('@');
    if (parts.length !== 2) {
      return { isValid: false, error: 'Email must have exactly one @ symbol' };
    }
    
    const [localPart, domain] = parts;
    
    if (localPart.length === 0) {
      return { isValid: false, error: 'Email must have text before @' };
    }
    
    if (domain.length === 0) {
      return { isValid: false, error: 'Email must have domain after @' };
    }
    
    if (!domain.includes('.')) {
      return { isValid: false, error: 'Email must have a domain extension (e.g., .com)' };
    }
    
    const domainParts = domain.split('.');
    if (domainParts[domainParts.length - 1].length < 2) {
      return { isValid: false, error: 'Domain extension must be at least 2 characters (e.g., .com, .org)' };
    }
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, error: 'Please enter a valid email address' };
    }
    
    return { isValid: true };
  };

  const handleEmailBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const email = event.currentTarget.value.trim();
    if (email) {
      const validation = validateEmail(email);
      if (!validation.isValid) {
        setEmailError(validation.error || 'Please enter a valid email address');
      } else {
        setEmailError('');
      }
    }
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (emailError) {
      setEmailError('');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');
    setEmailError('');
    
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get('email') ?? '').trim();
    
    // Validate email BEFORE any submission
    const validation = validateEmail(email);
    if (!validation.isValid) {
      setEmailError(validation.error || 'Please enter a valid email address');
      return; // Stop here - don't proceed
    }
    
    setStatus('sending');
    
    try {
      // Using FormSubmit.co - a free service that sends form submissions to your email
      const response = await fetch('https://formsubmit.co/ajax/dhanashree.dodiya@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      const json = await response.json();
      
      if (json.success) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error(json.message || 'Something went wrong');
      }
    } catch (error) {
      setStatus('error');
      setErrorMsg(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  if (status === 'success') {
    return (
      <main className="page-main contact-main">
        <section className="page-intro">
          <SlideUp>
            <SectionHeading number="CONTACT" title="Get in Touch" />
          </SlideUp>
        </section>
        <div className="contact-grid">
          <div className="contact-details">
            <SlideUp delay={0.1}>
              <div className="open-pill"><span /> Open to full-time roles & freelance projects</div>
            </SlideUp>
            <SlideUp delay={0.15}>
              <ContactItem icon={<Mail />} label="Email" value="dhanashree.dodiya@gmail.com" />
            </SlideUp>
            <SlideUp delay={0.2}>
              <ContactItem icon={<Github />} label="GitHub" value="github.com/dhanashree-dodiya07" />
            </SlideUp>
            <SlideUp delay={0.25}>
              <ContactItem icon={<Linkedin />} label="LinkedIn" value="linkedin.com/in/dhanashree-dodiya" />
            </SlideUp>
            <SlideUp delay={0.3}>
              <p className="response-note">// I typically respond within 24 hours.</p>
            </SlideUp>
          </div>
          <SlideUp delay={0.2}>
            <div className="contact-form success-state">
              <div className="success-icon">✓</div>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <button onClick={() => setStatus('idle')} className="gradient-button">Send another message</button>
            </div>
          </SlideUp>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main contact-main">
      <section className="page-intro">
        <SlideUp>
          <SectionHeading number="CONTACT" title="Get in Touch" />
        </SlideUp>
        <SlideUp delay={0.1}>
          <p className="intro-copy">Whether you have a project in mind, a role to fill, or just want to say<br className="desktop-only" /> hello — I'd love to hear from you.</p>
        </SlideUp>
      </section>
      <div className="contact-grid">
        <div className="contact-details">
          <SlideUp delay={0.2}>
            <div className="open-pill"><span /> Open to full-time roles & freelance projects</div>
          </SlideUp>
          <SlideUp delay={0.25}>
            <ContactItem icon={<Mail />} label="Email" value="dhanashree.dodiya@gmail.com" />
          </SlideUp>
          <SlideUp delay={0.3}>
            <ContactItem icon={<Github />} label="GitHub" value="github.com/dhanashree-dodiya07" />
          </SlideUp>
          <SlideUp delay={0.35}>
            <ContactItem icon={<Linkedin />} label="LinkedIn" value="linkedin.com/in/dhanashree-dodiya" />
          </SlideUp>
          <SlideUp delay={0.4}>
            <p className="response-note">// I typically respond within 24 hours.</p>
          </SlideUp>
        </div>
        <SlideUp delay={0.2}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="New Portfolio Contact!" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <div className="form-row">
              <label>Name <b>*</b><input name="name" required placeholder="Your name" /></label>
              <label>Email <b>*</b><input name="email" required type="email" placeholder="you@example.com" onChange={handleEmailChange} onBlur={handleEmailBlur} /></label>
            </div>
            {emailError && <p className="error-message" style={{ marginTop: '-10px', marginBottom: '10px' }}>{emailError}</p>}
            <label>Subject<input name="subject" placeholder="What's this about?" /></label>
            <label>Message <b>*</b><textarea name="message" required placeholder="Tell me about your project, role, or just say hello..." /></label>
            {status === 'error' && <p className="error-message">{errorMsg}</p>}
            <button className="gradient-button submit-button" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : <><Send size={14} /> Send Message</>}
            </button>
          </form>
        </SlideUp>
      </div>
    </main>
  );
}
