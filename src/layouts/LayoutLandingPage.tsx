import React, { type PropsWithChildren } from "react";

export const LayoutLandingPage: React.FC<PropsWithChildren> = ({
  children,
}) => {
  return <div>
    <h1 className="text-2xl">Langing Page</h1>
    {children}</div>;
};
