import { SVGProps } from 'react';

const LogOut = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 17l5-5-5-5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 12H3" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default LogOut;
