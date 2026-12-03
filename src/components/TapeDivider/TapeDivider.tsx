import ArcaneCube from '@/components/ArcaneCube/ArcaneCube';
import './TapeDivider.css';

const LTR_ITEMS = [
  { brand: 'TIFORGE 2.0', word: 'RE:IMAGINE' },
  { brand: 'TIFORGE 2.0', word: 'BUILD A BETTER TOMORROW' },
  { brand: 'TIFORGE 2.0', word: '30–31 JAN 2027' },
  { brand: 'TIFORGE 2.0', word: 'REC CHENNAI' },
];

const RTL_ITEMS = [
  { brand: 'TIFORGE 2.0', word: 'ENGINEERING THE FUTURE' },
  { brand: 'TIFORGE 2.0', word: 'CREATE · INNOVATE · BUILD' },
  { brand: 'TIFORGE 2.0', word: 'NATIONAL HACKATHON' },
  { brand: 'TIFORGE 2.0', word: 'EDITION 2.0' },
];

function TapeHalf({ items }: { items: { brand: string; word: string }[] }) {
  return (
    <div className="tape-strip__group">
      {[0, 1].map((copy) =>
        items.map((item, idx) => (
          <span key={`${copy}-${item.brand}-${idx}`} className="tape-strip__item">
            <span className="tape-strip__brand">{item.brand}</span>
            <span className="tape-strip__slash" aria-hidden="true">
              //
            </span>
            <span className="tape-strip__word">{item.word}</span>
            <span className="tape-strip__sep" aria-hidden="true" />
          </span>
        ))
      )}
    </div>
  );
}

interface TapeDividerProps {
  visible?: boolean;
}

export function TapeDivider({ visible = true }: TapeDividerProps) {
  return (
    <div className={`tape-divider ${visible ? 'tape-divider--visible' : ''}`}>
      <div className="tape-divider__grid-lines" aria-hidden="true">
        <span className="tape-divider__grid-line" />
        <span className="tape-divider__grid-line" />
        <span className="tape-divider__grid-line" />
        <span className="tape-divider__grid-line" />
      </div>

      {/* Left is lower, right is higher — scrolls right to left */}
      <div className="tape-strip tape-strip--rtl" aria-hidden="true">
        <div className="tape-strip__track">
          <TapeHalf items={RTL_ITEMS} />
          <TapeHalf items={RTL_ITEMS} />
        </div>
      </div>

      {/* Left is up, right is down — scrolls left to right */}
      <div className="tape-strip tape-strip--ltr" aria-hidden="true">
        <div className="tape-strip__track">
          <TapeHalf items={LTR_ITEMS} />
          <TapeHalf items={LTR_ITEMS} />
        </div>
      </div>

      {/* Centered interactive 3D ArcaneCube at the ribbon intersection */}
      <div className="tape-divider__cube-slot">
        <div className="tape-divider__cube-halo" aria-hidden="true" />
        <ArcaneCube
          autoRotate={true}
          interactive={true}
          showLabel={true}
          className="arcane-cube--divider"
        />
      </div>
    </div>
  );
}
