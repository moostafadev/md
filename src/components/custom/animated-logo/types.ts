export type ChevronSide = -1 | 1;

export type ChevronProps = {
  side: ChevronSide;
};

export type AnimatedLogoProps = {
  className?: string;
  onComplete?: () => void;
};
