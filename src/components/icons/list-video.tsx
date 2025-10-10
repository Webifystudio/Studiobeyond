import { SVGProps } from 'react';

const ListVideo = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 12h8" />
    <path d="M10 18h8" />
    <path d="M10 6h8" />
    <path d="M4 6h.01" />
    <path d="M4 12h.01" />
    <path d="M4 18h.01" />
    <path d="m2 12 1-1" />
    <path d="m3 11 1 1" />
  </svg>
);

export default ListVideo;
