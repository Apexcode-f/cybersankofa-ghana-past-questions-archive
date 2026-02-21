export interface USSDService {
  id: string;
  carrier: 'MTN' | 'Telecel' | 'AT' | 'General';
  serviceName: string;
  code: string;
  description: string;
  color: string;
}
export interface ExternalPortal {
  id: string;
  name: string;
  url: string;
  description: string;
  type: 'learning' | 'payment' | 'results';
}
export const USSD_SERVICES: USSDService[] = [
  {
    id: 'mtn-results',
    carrier: 'MTN',
    serviceName: 'WAEC Result Checker',
    code: '*955#',
    description: 'Purchase result checker vouchers and check placement status directly on MTN.',
    color: 'bg-[#FFCC00] text-black border-[#E6B800]',
  },
  {
    id: 'telecel-results',
    carrier: 'Telecel',
    serviceName: 'Exam Voucher Portal',
    code: '*889#',
    description: 'Official Telecel portal for WAEC vouchers and academic services.',
    color: 'bg-[#E60000] text-white border-[#CC0000]',
  },
  {
    id: 'at-results',
    carrier: 'AT',
    serviceName: 'Academic Services',
    code: '*170#',
    description: 'Access AT (AirtelTigo) payment services for educational bills and vouchers.',
    color: 'bg-[#003399] text-white border-[#002673]',
  },
];
export const EXTERNAL_PORTALS: ExternalPortal[] = [
  {
    id: 'ges-official',
    name: 'Ghana Education Service',
    url: 'https://ges.gov.gh',
    description: 'Official portal for educational updates, curriculum resources, and teacher postings.',
    type: 'learning',
  },
  {
    id: 'mybece',
    name: 'MyBECE Portal',
    url: 'https://mybece.com',
    description: 'Free comprehensive resource for BECE candidates including placement tips.',
    type: 'learning',
  },
  {
    id: 'kuulpay',
    name: 'Kuulpay',
    url: 'https://kuulpay.com',
    description: 'Secure instant purchase of BECE, WASSCE, and School Placement vouchers.',
    type: 'payment',
  },
  {
    id: 'waec-direct',
    name: 'WAEC Direct Ghana',
    url: 'https://ghana.waecdirect.org',
    description: 'The official national examination body result checking portal.',
    type: 'results',
  },
];