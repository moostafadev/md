"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

import { AnimatedLogo } from "@/components/custom/animated-logo";
import { Logo, type LogoProps } from "@/components/custom/logo";
import { LOGO_SIZE_CLASSES } from "@/components/custom/logo/constants";
import { setNavigating, useIsNavigating } from "@/shared/i18n/navigation-state";

type BrandLogoProps = {
  size?: LogoProps["size"];
};

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const pathname = usePathname();
  const navigating = useIsNavigating();
  const [clicked, setClicked] = useState(false);
  const [cycle, setCycle] = useState(0);
  const navigatingRef = useRef(navigating);

  useEffect(() => {
    navigatingRef.current = navigating;
  }, [navigating]);

  useEffect(() => {
    setNavigating(false);
  }, [pathname]);

  const playing = clicked || navigating;

  const handleComplete = () => {
    if (navigatingRef.current) {
      setCycle((c) => c + 1);
    } else {
      setClicked(false);
    }
  };

  return (
    <span className="inline-flex" onClick={() => setClicked(true)}>
      {playing ? (
        <LazyMotion features={domAnimation}>
          <MotionConfig reducedMotion="user">
            <AnimatedLogo
              key={cycle}
              className={`${LOGO_SIZE_CLASSES[size]} w-auto`}
              onComplete={handleComplete}
            />
          </MotionConfig>
        </LazyMotion>
      ) : (
        <Logo size={size} />
      )}
    </span>
  );
}
