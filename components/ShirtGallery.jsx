import { SHIRTS } from "../lib/config";

export default function ShirtGallery() {
  return (
    <div className="shirt-grid">
      {SHIRTS.map((shirt) => (
        <figure key={shirt.src} className="shirt-card">
          <img src={shirt.src} alt={shirt.alt} loading="lazy" />
          <figcaption>{shirt.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
