import { SVGProps } from 'react';

export const LotusIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M12,2C12,2 14.5,6.5 15.5,9.5C16.5,12.5 18,14.5 21,15.5C21,15.5 18.5,16 16.5,16.5C14.5,17 12,22 12,22C12,22 9.5,17 7.5,16.5C5.5,16 3,15.5 3,15.5C6,14.5 7.5,12.5 8.5,9.5C9.5,6.5 12,2 12,2M12,5.5C11,8 10,10.5 8.5,12.5C7.5,13.5 6.5,14 5,14.5C6.5,15 8,15.5 9.5,16.5C11,17.5 12,19.5 12,19.5C12,19.5 13,17.5 14.5,16.5C16,15.5 17.5,15 19,14.5C17.5,14 16.5,13.5 15.5,12.5C14,10.5 13,8 12,5.5Z" />
    </svg>
);

export const DiyaIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        {/* Flame */}
        <path d="M12 12C12 12 10.5 8 12 4C13.5 8 12 12 12 12Z" fill="currentColor" className="text-gold" />
        <path d="M12 12C12 12 11 9 12 6C13 9 12 12 12 12Z" fill="white" className="opacity-80" />
        {/* Lamp Body */}
        <path d="M5 12C5 12 5 18 12 18C19 18 19 12 19 12H5Z" fill="currentColor" />
        {/* Stand */}
        <path d="M10 18L9 22H15L14 18" />
        <path d="M7 22H17" strokeWidth="2" />
    </svg>
);
