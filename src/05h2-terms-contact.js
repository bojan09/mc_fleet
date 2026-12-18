/* ===========================================================================
   TERMS OF USE and CONTACT
   Plain-language terms for a free training site, and a contact page that
   opens a pre-filled email (no form backend: zero cost, nothing stored).
   Uses CONTACT_EMAIL from 05h-privacy.
   =========================================================================== */
const TERMS_UPDATED = 'December 2026';

function viewTerms() {
  const sec = (id, t, body) => `<section class="pv-sec" id="terms-${id}"><h2>${t}</h2>${body}</section>`;
  const p = (s) => `<p>${s}</p>`;
  const toc = [['what', 'What Trucking Academy is'], ['advice', 'Training, not advice'], ['certs', 'Certificates'], ['accounts', 'Accounts'], ['use', 'Using the site fairly'], ['teams', 'Trainer groups'], ['content', 'Content and credits'], ['service', 'The service can change'], ['liability', 'No guarantees'], ['changes', 'Changes to these terms']];
  const html = `<div class="page page--narrow pv">
    ${pageHead({ eyebrow: `${icon('file', 'icon--sm')} Terms`, title: 'Terms of use', text: `The rules for using Trucking Academy, in plain words. Last updated ${TERMS_UPDATED}.` })}
    <div class="callout callout--info" role="note"><span class="callout__icon">${icon('info')}</span><div><h2 class="pv-short">The short version</h2><p>Trucking Academy is a free training site. It teaches the general job; your company's procedures and the regulations themselves always come first. Certificates show you finished a course here, nothing more. Use the site honestly, keep your account to yourself, and don't try to break it.</p></div></div>
    <nav class="terms-toc" aria-label="On this page"><ol>${toc.map(([id, t]) => `<li><a href="#/terms" data-terms-jump="terms-${id}">${t}</a></li>`).join('')}</ol></nav>

    ${sec('what', 'What Trucking Academy is', p('Trucking Academy is an online training course for fleet operations work: maintenance, safety, after-hours, dispatch, security and related desks. You can use it without an account. By using the site, you agree to these terms. If you don\'t agree, please don\'t use it.'))}

    ${sec('advice', 'Training, not advice', p('Lessons explain general U.S. rules and common good practice so you can learn the job. They are <strong>not legal, compliance, medical or safety advice</strong> for a specific situation.') + `<ul class="pv-list">${[
      'Rules are summarised from Title 49 of the Code of Federal Regulations and other public sources, as checked on the dates given in the lessons. Rules change; the official text is what counts.',
      'Your employer\'s written procedures, spending limits and contacts come first. When this course and your procedure differ, follow your procedure and ask your team leader.',
      'In an emergency, call 911. Don\'t use this site to decide what to do in a live emergency.',
      'Companies, people, unit numbers and documents in lessons, scenarios and Call Desk calls are fictional. Any likeness to real people or companies is by chance.'
    ].map((t) => `<li>${icon('check-circle', 'icon--sm')}<span>${t}</span></li>`).join('')}</ul>`)}

    ${sec('certs', 'Certificates', p('A certificate shows that you passed the final assessment of a level on this site, on the date shown. It is <strong>not</strong> a license, a CDL endorsement, a government certification or proof of employment, and it doesn\'t replace training your employer or the law requires.') + p('Verification codes let anyone with the code check the name, level, score and date on the <a href="#/verify">certificate check page</a>. Don\'t alter a certificate or present someone else\'s as yours; we may withdraw codes that are misused.'))}

    ${sec('accounts', 'Accounts', p('An account is optional and is for one person. Keep your sign-in details private and don\'t share your account. You are responsible for what is done with it. You can delete your account at any time from your <a href="#/profile">Profile</a> or the <a href="#/privacy">Privacy</a> page. We may suspend an account that breaks these terms.'))}

    ${sec('use', 'Using the site fairly', `<ul class="pv-list">${[
      'Don\'t try to break, overload, probe or get around the site\'s security, or access other people\'s data.',
      'Don\'t copy the course in bulk, scrape it, or republish it as your own.',
      'Don\'t upload a profile picture that is unlawful, offensive or someone else\'s image without permission.',
      'Don\'t use the site to impersonate a company, a trainer or another learner.'
    ].map((t) => `<li>${icon('x-circle', 'icon--sm')}<span>${t}</span></li>`).join('')}</ul>`)}

    ${sec('teams', 'Trainer groups', p('Trainers who create a group can see the progress, scores, certificates and answers of the people who join it, as described on the <a href="#/privacy">Privacy</a> page. If you run a group for your company, you are responsible for telling your learners this and for having any permission your workplace requires. Learners can leave a group at any time.'))}

    ${sec('content', 'Content and credits', p('The lesson text, exercises, scenarios and design are © Trucking Academy. You may use them for your own learning and to train your own team through the site; please don\'t republish them elsewhere.') + `<ul class="pv-list">${[
      'Photos in the Visual Library belong to their authors and are used under the licences shown with each photo.',
      'Call Desk voices are AI-generated and the people are fictional. Voices are made with Piper TTS from the LibriTTS-R dataset (CC BY 4.0).',
      'Product and company names in Software & Platforms (for example Samsara and Fleetio) belong to their owners. Trucking Academy is not affiliated with or endorsed by them, and doesn\'t show their screens.'
    ].map((t) => `<li>${icon('info', 'icon--sm')}<span>${t}</span></li>`).join('')}</ul>`)}

    ${sec('service', 'The service can change', p('Trucking Academy is provided free of charge. We may add, change or remove lessons, features or the whole service at any time, and the site may sometimes be unavailable. Progress kept only in your browser can be lost if you clear your browser data; signing in keeps a copy with your account.'))}

    ${sec('liability', 'No guarantees', p('We work to keep the content accurate and up to date, but the site is provided "as is", without any promise that it is complete, current, error-free or fit for a particular purpose. To the fullest extent the law allows, Trucking Academy is not responsible for any loss or damage that comes from using the site or relying on its content. Nothing in these terms limits rights you have by law that can\'t be limited.') + p(`Spot a mistake? <a href="#/contact">Tell us</a> and we'll fix it.`))}

    ${sec('changes', 'Changes to these terms', p('If we change these terms, we will update the date at the top of this page. Using the site after a change means you accept the new terms. Questions about the terms: see <a href="#/contact">Contact</a>.'))}
  </div>`;
  return {
    html, title: 'Terms of use', nav: 'privacy', crumbs: [['Terms of use']],
    after: (v) => $$('[data-terms-jump]', v).forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.termsJump);
      if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }))
  };
}

/* Contact topics: each opens the visitor's own email app with a subject and
   prompts filled in. Nothing is sent or stored by the site. */
const CONTACT_TOPICS = [
  { icon: 'flag', title: 'Report a mistake', text: 'Something wrong, unclear or out of date in a lesson, question or call.', subject: 'Content mistake', body: 'Page or lesson:\nLink (if you have it):\n\nWhat is wrong or unclear:\n\nWhat you think it should say (optional):\n' },
  { icon: 'users', title: 'Training a team', text: 'Questions about trainer groups, onboarding new hires or using the course at your company.', subject: 'Training a team', body: 'Company (optional):\nRoughly how many learners:\nWhich departments:\n\nYour question:\n' },
  { icon: 'shield', title: 'Your data or account', text: 'Data requests, account problems, or a deletion you can\'t do yourself.', subject: 'Data or account request', body: 'The email address on the account (if any):\n\nWhat you need:\n' },
  { icon: 'award', title: 'Certificates', text: 'A certificate that won\'t verify, a wrong name, or a question about what it shows.', subject: 'Certificate question', body: 'Verification code (if any):\nName on the certificate:\n\nYour question:\n' },
  { icon: 'zap', title: 'Something isn\'t working', text: 'A page that won\'t load, audio that won\'t play, progress that didn\'t sync.', subject: 'Something is not working', body: 'What you were doing:\nWhat happened:\nDevice and browser (for example iPhone, Safari):\n' },
  { icon: 'message', title: 'Ideas and anything else', text: 'A lesson you\'d like to see, feedback, or a question that fits nowhere else.', subject: 'Idea or question', body: '' }
];
const contactHref = (t) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Trucking Academy: ${t.subject}`)}${t.body ? `&body=${encodeURIComponent(t.body)}` : ''}`;

function viewContact() {
  const html = `<div class="page page--narrow pv">
    ${pageHead({ eyebrow: `${icon('mail', 'icon--sm')} Contact`, title: 'Contact us', text: 'Pick a topic and your email app opens with the right questions filled in. Or write to us directly.' })}
    <div class="contact-grid">${CONTACT_TOPICS.map((t) => `<a class="card contact-card" href="${esc(contactHref(t))}">
      <span class="contact-card__icon">${icon(t.icon)}</span>
      <span class="contact-card__body"><strong>${esc(t.title)}</strong><span>${esc(t.text)}</span></span>
      ${icon('arrow-r', 'icon--sm contact-card__go')}</a>`).join('')}</div>

    <section class="pv-sec contact-direct"><h2>Write directly</h2>
      <p class="contact-email"><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a><button type="button" class="btn btn--ghost btn--sm" data-copy-email>${icon('copy', 'icon--sm')} Copy</button></p>
      <p class="small muted">Please don't send passwords, payment details, or drivers' or colleagues' personal information. For a problem on a specific page, the <strong>Report a problem</strong> link at the bottom of every lesson fills in the page for you.</p>
    </section>

    <section class="pv-sec"><h2>You may find the answer here</h2>
      <ul class="pv-list">${[
        ['#/privacy', 'What we store, and how to delete your data or account'],
        ['#/verify', 'Check a certificate with its code'],
        ['#/trainer', 'Set up a trainer group for your team'],
        ['#/terms', 'Terms of use']
      ].map(([h, t]) => `<li>${icon('chev-r', 'icon--sm')}<span><a href="${h}">${t}</a></span></li>`).join('')}</ul>
    </section>

    <div class="callout callout--warning" role="note"><span class="callout__icon">${icon('alert')}</span><div><p><strong>Not for emergencies or live calls.</strong> Trucking Academy is a training site. For an emergency on the road, call 911. For a real work situation, follow your company's procedure and contact your team leader.</p></div></div>
  </div>`;
  return {
    html, title: 'Contact', nav: 'privacy', crumbs: [['Contact']],
    after: (v) => $$('[data-copy-email]', v).forEach((b) => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(CONTACT_EMAIL); toast({ kind: 'success', title: 'Email address copied' }); }
      catch { toast({ kind: 'warning', title: 'Couldn\'t copy', text: CONTACT_EMAIL }); }
    }))
  };
}
