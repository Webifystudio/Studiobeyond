import { SVGProps } from 'react';

const Clapperboard = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M4 11l4.48-4.48" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.52 6.52L20 11" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 11h16" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 11v10h16V11" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.75 16.5h4.5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Clapperboard;
