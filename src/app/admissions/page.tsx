import type { Metadata } from 'next';
import Navbar from '@/Navbar';
import Footer from '@/Footer';
import EnquiryForm from '@/components/EnquiryForm';
import { programmes } from '@/lib/programmes';

export const metadata: Metadata = { title: 'Admissions | Future Foundation', description: 'Find your programme and discuss admission to Future Foundation coaching centre.' };
const faqs = [
  ['Which programme is right for me?', 'Foundation focuses on school concepts for Classes 8–10. Students in Classes 11–12 can explore JEE or NEET preparation based on their interests. Share your goals with the centre to discuss the right fit.'],
  ['How do I find out about fees and batch timings?', 'Contact the centre for current fees, available batches, class timings, and any programme-specific details. These are confirmed directly before you enroll.'],
  ['Can a parent make an enquiry?', 'Yes. Parents and guardians are welcome to enquire on behalf of a student. Include the student’s name, current class, and programme of interest.'],
  ['Does this form confirm my admission?', 'The form sends an admission enquiry. The centre will discuss programme details, availability, requirements, and the enrollment process with you before admission is confirmed.'],
  ['What should I prepare for my first conversation?', 'Think about your current class, subjects you find challenging, and exams you want to prepare for. Ask the centre about any documents needed for enrollment.'],
];
export default async function AdmissionsPage({ searchParams }: { searchParams: Promise<{ programme?: string }> }) {
  const { programme } = await searchParams;
  const initial = programmes.some(item => item.id === programme) ? programme : '';
  return <div className="public-site"><Navbar /><main id="main-content" className="site-container"><div className="page-intro"><p className="eyebrow">A NEW CHAPTER, TOGETHER</p><h1>Big goals begin<br /><span>with one small step.</span></h1><p>Choosing a coaching programme is an important decision. Let’s understand your goals, answer your questions, and plan the way forward.</p></div>
    <div className="page-content"><div className="admissions-grid"><EnquiryForm initialProgramme={initial} /><aside className="panel admission-aside"><p className="eyebrow">WHAT HAPPENS NEXT?</p><h2>A simple start to<br />a meaningful journey.</h2><ul>{[['01', 'Share your goals', 'Tell us where you are now and where you’d like to go.'], ['02', 'Discuss your options', 'Ask about the programme, teaching approach, fees, and available batches.'], ['03', 'Plan your next step', 'Confirm the details with the centre and get ready to begin.']].map(([number, title, text]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul></aside></div>
      <section id="faqs" className="faq-section"><p className="eyebrow">A LITTLE MORE CLARITY</p><h2>Questions? Start here.</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    </div>
  </main><Footer /></div>;
}
