import "./index.css";
import { Composition } from "remotion";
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
    </>
  );
};
