import { SVGProps } from 'react';

const Film = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="2.18" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 2v20" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 2v20" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 12h20" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 7h5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 17h5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 17h5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 7h5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Film;
