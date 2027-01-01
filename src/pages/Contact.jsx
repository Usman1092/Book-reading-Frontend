// // src/pages/Contact.jsx
// import { useState } from 'react';
// import './Simple.css';

// export default function Contact() {
//   const [sent, setSent] = useState(false);

//   function handleSubmit(e) {
//     e.preventDefault();
//     // No backend contact endpoint exists yet — this simply confirms
//     // receipt in the UI. Wire this up to a real endpoint if needed.
//     setSent(true);
//   }

//   return (
//     <>
//       <div className="page-header">
//         <div className="container">
//           <span className="eyebrow">Get in touch</span>
//           <h1>Contact</h1>
//           <p>Questions about your account, a book, or access? Send us a message.</p>
//         </div>
//       </div>
//       <div className="container simple-content">
//         {sent ? (
//           <div className="alert alert-info">Thanks — we'll get back to you soon.</div>
//         ) : (
//           <form className="form-card" onSubmit={handleSubmit}>
//             <div className="field">
//               <label htmlFor="name">Name</label>
//               <input id="name" type="text" required />
//             </div>
//             <div className="field">
//               <label htmlFor="email">Email</label>
//               <input id="email" type="email" required />
//             </div>
//             <div className="field">
//               <label htmlFor="message">Message</label>
//               <textarea id="message" rows={5} required />
//             </div>
//             <button className="btn btn-primary btn-block" type="submit">Send message</button>
//           </form>
//         )}
//       </div>
//     </>
//   );
// }












// src/pages/Contact.jsx
import { useState } from 'react';
import './Contact.css';

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  'https://book-reading-backend-1.onrender.com/api';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    setIsError(false);

    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || 'Message nahi gaya. Dobara koshish karo.');
      }

      setStatus(data.message || 'Message bhej diya gaya hai. Admin jald jawab dega.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setIsError(true);
      setStatus(err.message || 'Message nahi gaya. Dobara koshish karo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      <div className="contact-card">
        <h1 className="contact-title">Admin se Rabta Karo</h1>
        <p className="contact-text">
          Payment, subscription ya kisi book ke baray mein masla hai to yahan
          likho. Jawab aapke email par aayega, is liye apna sahi email likhna.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Aapka naam
            <input
              name="name"
              type="text"
              placeholder="Misal: Ahmed Ali"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Aapka email
            <input
              name="email"
              type="email"
              placeholder="Misal: ahmed@gmail.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subject
            <input
              name="subject"
              type="text"
              placeholder="Misal: Payment ho gayi lekin book nahi khul rahi"
              value={form.subject}
              onChange={handleChange}
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              placeholder="Apna masla tafseel se likho"
              value={form.message}
              onChange={handleChange}
              rows={6}
              required
            />
          </label>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? 'Bhej raha hai...' : 'Message Bhejo'}
          </button>
        </form>

        {status && (
          <p className={isError ? 'contact-status error' : 'contact-status success'}>
            {status}
          </p>
        )}
      </div>
    </main>
  );
}