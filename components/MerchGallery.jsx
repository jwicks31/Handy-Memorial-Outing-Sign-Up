import Image from "next/image";
import { MERCH, MERCH_FEATURE } from "../lib/config";

export default function MerchGallery() {
  return (
    <>
      <div className="merch-grid">
        {MERCH.map((item) => (
          <figure key={item.src} className="merch-card">
            <Image src={item.src} alt={item.alt} width={item.width} height={item.height} />
            <figcaption>
              <div className="merch-name">{item.name}</div>
              <div className="merch-desc">{item.desc}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      <figure className="merch-feature">
        <Image
          src={MERCH_FEATURE.src}
          alt={MERCH_FEATURE.alt}
          width={MERCH_FEATURE.width}
          height={MERCH_FEATURE.height}
        />
      </figure>
    </>
  );
}
