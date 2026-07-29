import "./index.css";
import { Composition } from "remotion";
import { BANNER, Banner } from "./quickpay/Banner";
import { Trailer } from "./quickpay/Trailer";
import { TOTAL_DURATION } from "./quickpay/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QuickpayTrailer"
        component={Trailer}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* The README banner. `npx remotion still Banner img/banner.png`. */}
      <Composition
        id="Banner"
        component={Banner}
        durationInFrames={1}
        fps={30}
        width={BANNER.width}
        height={BANNER.height}
      />
    </>
  );
};
