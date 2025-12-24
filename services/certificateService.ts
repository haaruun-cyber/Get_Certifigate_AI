
import { Certificate } from '../types';

const STORAGE_KEY = 'certitrust_certificates';

// Seed data with simplified ID format
const initialCertificates: Certificate[] = [
  {
    id: '135747',
    fullName: 'John Doe',
    courseName: 'Advanced Web Development',
    issueDate: '2024-05-15',
    issuer: 'CertiTrust Academy',
    grade: 'A+',
    description: 'Successfully completed 120 hours of hands-on React and Node.js training.'
  },
  {
    id: 'myid',
    fullName: 'Jane Smith',
    courseName: 'Data Science Foundations',
    issueDate: '2024-06-20',
    issuer: 'CertiTrust Academy',
    grade: 'Distinction',
    description: 'Demonstrated proficiency in Python, Statistics, and Machine Learning models.'
  }
];

export const certificateService = {
  initialize: () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCertificates));
    }
  },

  getAllCertificates: (): Certificate[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getCertificateById: (id: string): Certificate | null => {
    const certs = certificateService.getAllCertificates();
    return certs.find(c => c.id.toLowerCase() === id.toLowerCase()) || null;
  },

  addCertificate: (cert: Certificate): void => {
    const certs = certificateService.getAllCertificates();
    certs.push(cert);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(certs));
  },

  deleteCertificate: (id: string): void => {
    const certs = certificateService.getAllCertificates();
    const updated = certs.filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};
