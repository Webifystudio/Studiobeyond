import { SVGProps } from 'react';

const Clapperboard = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 11l4.48-4.48" />
    <path d="M15.52 6.52L20 11" />
    <path d="M4 11h16" />
    <path d="M4 11v10h16V11" />
    <path d="M9.75 16.5h4.5" />
    <path d="m8.5 2.5 7 7" />
    <path d="m15.5 2.5-7 7" />
  </svg>
);

export default Clapperboard;
