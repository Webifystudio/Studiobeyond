import { SVGProps } from 'react';

const ListVideo = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M10 12l5-3-5-3v6z" stroke="#F97316" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 21H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v7" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 10h8" stroke="#18181B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default ListVideo;
