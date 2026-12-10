import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ContainerProps {
  children?: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={twMerge(
        `w-full max-w-[1920px] px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 mx-auto`,
        className
      )}
    >
      {children}
    </div>
  );
}
