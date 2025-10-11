
import { SVGProps } from 'react';

const Discord = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M15.5 10.5c-.5-1-1.5-1-1.5-1l-.5 2c0 0 .5 0 1 .5a2.5 2.5 0 0 1 2.5 2.5c0 1.5-2 2.5-2 2.5l-2-1" />
        <path d="M8.5 10.5c.5-1 1.5-1 1.5-1l.5 2c0 0-.5 0-1 .5a2.5 2.5 0 0 0-2.5 2.5c0 1.5 2 2.5 2 2.5l2-1" />
        <path d="M7 16h10" />
    </svg>
);

export default Discord;
