import React from "react";
import {Composition} from "remotion";
import {CarouselComp, CData} from "./Carousel";
import zee from "../../public/carousel/zee/carousel.json";
import mdr from "../../public/carousel/mdr/carousel.json";
import irdai from "../../public/carousel/irdai/carousel.json";
import pb from "../../public/carousel/pb/carousel.json";
import anupam from "../../public/carousel/anupam/carousel.json";
import adani from "../../public/carousel/adani/carousel.json";
import welspun from "../../public/carousel/welspun/carousel.json";
import kpigreen from "../../public/carousel/kpigreen/carousel.json";
import shyam from "../../public/carousel/shyam/carousel.json";
import angelone from "../../public/carousel/angelone/carousel.json";
import dmartq2 from "../../public/carousel/dmartq2/carousel.json";
import cablesub from "../../public/carousel/cablesub/carousel.json";
import lombardq2 from "../../public/carousel/lombardq2/carousel.json";
import shalimar from "../../public/carousel/shalimar/carousel.json";
import tataapl from "../../public/carousel/tataapl/carousel.json";
import alkemfa from "../../public/carousel/alkemfa/carousel.json";
import tataapl2 from "../../public/carousel/tataapl2/carousel.json";
import jioacn from "../../public/carousel/jioacn/carousel.json";
import aiatega from "../../public/carousel/aiatega/carousel.json";

const ALL = [zee, mdr, irdai, pb, anupam, welspun, adani, kpigreen, shyam, angelone, dmartq2, cablesub, lombardq2, shalimar, tataapl, alkemfa, tataapl2, jioacn, aiatega] as unknown as CData[];
export const CarouselCompositions: React.FC = () => (
  <>{ALL.map((D) => <Composition key={D.id} id={`CAR-${D.id}`} component={CarouselComp as any} defaultProps={{D}} durationInFrames={D.slides.length} fps={1} width={1080} height={1350}/>)}</>
);
