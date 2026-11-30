import {
  getPosterPalette,
  type PosterTemplateComponentProps,
  type PosterTemplateKey,
  type PosterTemplateProps,
} from "./types";
import { DarkPoster } from "./templates/DarkPoster";
import { EditorialPoster } from "./templates/EditorialPoster";
import { GradientPoster } from "./templates/GradientPoster";
import { MinimalPoster } from "./templates/MinimalPoster";
import { PosterHeader } from "./PosterHeader";

const TEMPLATE_COMPONENTS: Record<
  PosterTemplateKey,
  (props: PosterTemplateComponentProps) => React.ReactElement
> = {
  MINIMAL: MinimalPoster,
  GRADIENT: GradientPoster,
  EDITORIAL: EditorialPoster,
  DARK: DarkPoster,
};

export function PosterRenderer({
  template,
  themeColor,
  appearance = "light",
  ...props
}: PosterTemplateProps) {
  const Component = TEMPLATE_COMPONENTS[template] ?? MinimalPoster;
  const palette = getPosterPalette(appearance);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        backgroundColor: palette.canvas,
      }}
    >
      <Component {...props} themeColor={themeColor} appearance={appearance} />
      <PosterHeader themeColor={themeColor} appearance={appearance} />
    </div>
  );
}
