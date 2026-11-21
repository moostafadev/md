"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import type { AccordionContextValue, AccordionProps } from "./types";

const AccordionContext = createContext<AccordionContextValue | null>(null);

export default function Accordion({
  children,
  allowMultiple = false,
  defaultOpenValue,
  className = "",
}: AccordionProps) {
  const [openValues, setOpenValues] = useState<string[]>(
    defaultOpenValue ? [defaultOpenValue] : [],
  );

  const toggle = useCallback(
    (value: string) => {
      setOpenValues((current) => {
        const isCurrentlyOpen = current.includes(value);

        if (allowMultiple) {
          return isCurrentlyOpen
            ? current.filter((item) => item !== value)
            : [...current, value];
        }

        return isCurrentlyOpen ? [] : [value];
      });
    },
    [allowMultiple],
  );

  const isOpen = useCallback(
    (value: string) => openValues.includes(value),
    [openValues],
  );

  const contextValue = useMemo(
    () => ({ openValues, toggle, isOpen }),
    [openValues, toggle, isOpen],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={`flex flex-col gap-3 sm:gap-4 ${className}`}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export function useAccordion() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("useAccordion must be used inside Accordion");
  }

  return context;
}
