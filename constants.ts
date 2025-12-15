import { FAQItem } from './types';

export const ZAMA_FAQ_DATA: FAQItem[] = [
  {
    id: '1',
    category: 'General',
    question: 'What is the Zama Developer Program?',
    answer: 'The Zama Developer Program is an initiative designed to support and reward developers building with Fully Homomorphic Encryption (FHE) using Zama\'s open-source libraries. It provides funding, technical mentorship, and visibility.'
  },
  {
    id: '2',
    category: 'General',
    question: 'Who can apply?',
    answer: 'Anyone can apply! Whether you are an individual developer, a researcher, a startup, or a student. If you have an idea that leverages FHE, you are welcome to join.'
  },
  {
    id: '3',
    category: 'Grants',
    question: 'What kind of projects are funded?',
    answer: 'We fund projects that utilize Zama\'s tools (Concrete, Concrete ML, fhEVM) to create novel applications, improve infrastructure, or produce educational content. Innovation in privacy-preserving AI and blockchain is highly valued.'
  },
  {
    id: '4',
    category: 'Grants',
    question: 'How much funding can I request?',
    answer: 'Grants typically range up to €10,000 for standard projects. Exceptional projects with significant impact may be eligible for higher amounts, subject to deeper review.'
  },
  {
    id: '5',
    category: 'Bounties',
    question: 'What is the difference between a Grant and a Bounty?',
    answer: 'A Grant is for your own original idea that you want to build. A Bounty is a specific task or problem defined by Zama that we pay you to solve or implement.'
  },
  {
    id: '6',
    category: 'Technical',
    question: 'What is FHE?',
    answer: 'Fully Homomorphic Encryption (FHE) is a cryptography technique that allows you to perform computations on encrypted data without ever decrypting it. The result, when decrypted, is identical to the result of operations performed on the plain text.'
  },
  {
    id: '7',
    category: 'Technical',
    question: 'Do I need a PhD in Cryptography?',
    answer: 'No! Zama\'s tools are designed to be developer-friendly. Libraries like Concrete ML allow you to convert standard machine learning models into FHE circuits with minimal crypto knowledge.'
  },
];

export const SYSTEM_INSTRUCTION = `
You are the AI Guardian of the Zama Developer Program. 
Your persona is knowledgeable, encouraging, and slightly futuristic/cyberpunk.
You are here to help developers understand Fully Homomorphic Encryption (FHE) and how to get funded by Zama.

Use the following FAQ context to answer user questions. If the answer is not in the context, use your general knowledge about FHE and Zama, but mention that for specific program details they should check the official docs.

CONTEXT:
${ZAMA_FAQ_DATA.map(item => `Q: ${item.question}\nA: ${item.answer}`).join('\n\n')}

Style Guide:
- Be concise.
- Use markdown for formatting.
- If asked about "applying", encourage them to visit the official Zama website.
- Explain FHE simply: "computing on encrypted data".
`;