import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 20"
      width="250"
      height="20"
      {...props}
    >
      <text
        x="0"
        y="15"
        fontFamily="'Inter', sans-serif"
        fontSize="18"
        fontWeight="800"
        fill="#F97316"
      >
        Karrot AI Consultancy
      </text>
    </svg>
  );
}
