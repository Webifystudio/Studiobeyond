import { SVGProps } from 'react';

const Tv = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="3" y="3" width="18" height="13" rx="2" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 21h8" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 16v5" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Tv;
