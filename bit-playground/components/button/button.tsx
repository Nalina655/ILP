import React from 'react';

export type ButtonProps = {
  children?: React.ReactNode;
};

export function Button({ children }: ButtonProps) {
  return (
    <div>
      {children}
    </div>
  );
}