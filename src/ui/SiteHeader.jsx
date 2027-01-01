import Image from "next/image";
import { BUSINESS } from "../data/business";
import { PhoneIcon } from "./Icons";

export default function SiteHeader() {
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <a href="#top" className="brand" aria-label="K2D2 Batteries home">
          <Image src="/logo.png" alt="" width={42} height={42} className="brand__logo" priority />
          <span>
            <span className="brand__name">K<b>2</b>D<b>2</b> Batteries</span>
            <span className="brand__sub">Kolambakkam, Chengalpattu</span>
          </span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#products">Products</a>
          <a href="#photos">Photos</a>
          <a href="#reviews">Reviews</a>
          <a href="#nearby">Nearby areas</a>
          <a href="#visit">Visit</a>
          <a href="#faq">Questions</a>
        </nav>
        <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green btn--sm">
          <PhoneIcon /> <span className="long">{BUSINESS.phoneDisplay}</span><span className="short">Call</span>
        </a>
      </div>
    </header>
  );
}
