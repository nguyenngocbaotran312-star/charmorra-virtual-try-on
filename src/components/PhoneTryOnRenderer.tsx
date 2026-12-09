import React, { useId } from 'react';
import { CasePatternId, PhoneCaseProduct, PhoneColorOption, PhoneModel } from '../types';

interface PhoneTryOnRendererProps {
  phone: PhoneModel;
  phoneColor: PhoneColorOption;
  phoneCase: PhoneCaseProduct | null;
  view?: 'back' | 'front';
  className?: string;
  showShadow?: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

interface CameraBox {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
  type: 'island' | 'bar' | 'flush-samsung';
}

function getCameraBox(phone: PhoneModel, pad: number): CameraBox {
  const W = phone.widthRatio;
  const s = phone.cameraIslandScale;

  switch (phone.cameraLayout) {
    case 'bar-17-dual': {
      const w = W - 40;
      const h = 64 * s;
      return { x: pad + 20, y: pad + 20, w, h, r: 28, type: 'bar' };
    }
    case 'bar-17-pro': {
      const w = W - 36;
      const h = 88 * s;
      return { x: pad + 18, y: pad + 18, w, h, r: 26, type: 'bar' };
    }
    case 'dual-vertical': {
      const size = 86 * s;
      const w = phone.generation >= 16 ? 58 * s : size;
      const h = phone.generation >= 16 ? 96 * s : size;
      const r = phone.generation >= 16 ? 27 : 22;
      return { x: pad + 18, y: pad + 18, w, h, r, type: 'island' };
    }
    case 'dual-diagonal': {
      const size = 88 * s;
      return { x: pad + 18, y: pad + 18, w: size, h: size, r: 24, type: 'island' };
    }
    case 'triple-pro': {
      const size = 98 * s;
      return { x: pad + 17, y: pad + 17, w: size, h: size, r: 25, type: 'island' };
    }
    case 'samsung-vertical': {
      return { x: pad + 18, y: pad + 18, w: 40 * s, h: 112 * s, r: 20, type: 'flush-samsung' };
    }
    case 'samsung-ultra': {
      return { x: pad + 18, y: pad + 18, w: 72 * s, h: 116 * s, r: 22, type: 'flush-samsung' };
    }
  }
}

function Lens({
  cx,
  cy,
  r,
  ringColor = '#25232A',
}: {
  cx: number;
  cy: number;
  r: number;
  ringColor?: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2} fill={ringColor} />
      <circle cx={cx} cy={cy} r={r} fill="#141318" />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="#1D2030" />
      <circle cx={cx} cy={cy} r={r * 0.44} fill="#0D0E14" />
      <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.18} fill="#7B93C9" opacity="0.55" />
      <circle cx={cx + r * 0.22} cy={cy + r * 0.2} r={r * 0.09} fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}

function PhoneCameraModule({
  phone,
  phoneColor,
  box,
}: {
  phone: PhoneModel;
  phoneColor: PhoneColorOption;
  box: CameraBox;
}) {
  const { x, y, w, h, r, type } = box;
  const lensR = phone.generation >= 15 ? 14 : 12.5;

  if (type === 'flush-samsung') {
    const col1X = x + 19;
    const isUltra = phone.cameraLayout === 'samsung-ultra';
    return (
      <g>
        <Lens cx={col1X} cy={y + 20} r={12} ringColor={phoneColor.frameHex} />
        <Lens cx={col1X} cy={y + 56} r={12} ringColor={phoneColor.frameHex} />
        <Lens cx={col1X} cy={y + 92} r={12} ringColor={phoneColor.frameHex} />
        {isUltra ? (
          <>
            <Lens cx={x + 52} cy={y + 38} r={9} ringColor={phoneColor.frameHex} />
            <circle cx={x + 52} cy={y + 66} r={5} fill="#F5E6CA" stroke="#999" strokeWidth="1" />
            <Lens cx={x + 52} cy={y + 92} r={9} ringColor={phoneColor.frameHex} />
          </>
        ) : (
          <circle cx={col1X + 26} cy={y + 56} r={4.5} fill="#F5E6CA" stroke="#C5C0C8" strokeWidth="1" />
        )}
      </g>
    );
  }

  return (
    <g>
      {/* Camera plateau */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={r}
        fill={phoneColor.cameraIslandHex}
        stroke={phoneColor.frameHex}
        strokeWidth="1.5"
      />
      <rect
        x={x + 2}
        y={y + 2}
        width={w - 4}
        height={h - 4}
        rx={Math.max(r - 2, 6)}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {phone.cameraLayout === 'bar-17-dual' && (
        <>
          <Lens cx={x + 34} cy={y + h / 2} r={14} ringColor={phoneColor.frameHex} />
          <Lens cx={x + 76} cy={y + h / 2} r={14} ringColor={phoneColor.frameHex} />
          <circle cx={x + w - 26} cy={y + h / 2} r={6} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
          <circle cx={x + w - 44} cy={y + h / 2} r={2.5} fill="#36323B" />
        </>
      )}

      {phone.cameraLayout === 'bar-17-pro' && (
        <>
          <Lens cx={x + 30} cy={y + 27} r={13} ringColor={phoneColor.frameHex} />
          <Lens cx={x + 30} cy={y + h - 27} r={13} ringColor={phoneColor.frameHex} />
          <Lens cx={x + 72} cy={y + h / 2} r={13.5} ringColor={phoneColor.frameHex} />
          <circle cx={x + w - 26} cy={y + 26} r={6.5} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
          <circle cx={x + w - 26} cy={y + h - 26} r={7.5} fill="#25232A" />
          <circle cx={x + w - 26} cy={y + h / 2} r={2.2} fill="#36323B" />
        </>
      )}

      {phone.cameraLayout === 'dual-vertical' && phone.generation >= 16 && (
        <>
          <Lens cx={x + w / 2} cy={y + 26} r={13.5} ringColor={phoneColor.frameHex} />
          <Lens cx={x + w / 2} cy={y + h - 26} r={13.5} ringColor={phoneColor.frameHex} />
          <circle cx={x + w + 13} cy={y + h / 2} r={5.5} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
        </>
      )}

      {phone.cameraLayout === 'dual-vertical' && phone.generation < 16 && (
        <>
          <Lens cx={x + 26} cy={y + 25} r={12.5} ringColor={phoneColor.frameHex} />
          <Lens cx={x + 26} cy={y + h - 25} r={12.5} ringColor={phoneColor.frameHex} />
          <circle cx={x + w - 21} cy={y + 25} r={5.5} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
          <circle cx={x + w - 21} cy={y + h - 25} r={2.5} fill="#333" />
        </>
      )}

      {phone.cameraLayout === 'dual-diagonal' && (
        <>
          <Lens cx={x + 26} cy={y + 26} r={lensR} ringColor={phoneColor.frameHex} />
          <Lens cx={x + w - 26} cy={y + h - 26} r={lensR} ringColor={phoneColor.frameHex} />
          <circle cx={x + w - 24} cy={y + 24} r={5.5} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
          <circle cx={x + 24} cy={y + h - 24} r={2.5} fill="#333" />
        </>
      )}

      {phone.cameraLayout === 'triple-pro' && (
        <>
          <Lens cx={x + 28} cy={y + 27} r={lensR} ringColor={phoneColor.frameHex} />
          <Lens cx={x + 28} cy={y + h - 27} r={lensR} ringColor={phoneColor.frameHex} />
          <Lens cx={x + w - 28} cy={y + h / 2} r={lensR} ringColor={phoneColor.frameHex} />
          <circle cx={x + w - 26} cy={y + 21} r={5.8} fill="#F8E7C9" stroke="#C9B7AA" strokeWidth="1" />
          <circle cx={x + w - 26} cy={y + h - 21} r={7.2} fill="#212027" />
          <circle cx={x + w - 14} cy={y + h - 21} r={1.8} fill="#444" />
        </>
      )}
    </g>
  );
}

function CasePatternArtwork({
  patternId,
  W,
  H,
  pad,
  accentTextColor,
}: {
  patternId: CasePatternId;
  W: number;
  H: number;
  pad: number;
  accentTextColor: string;
}) {
  const cx = pad + W / 2;
  const cy = pad + H / 2;

  switch (patternId) {
    case 'coquette-bows': {
      const renderBow = (bx: number, by: number, scale: number, rot = 0) => (
        <g transform={`translate(${bx}, ${by}) rotate(${rot}) scale(${scale})`}>
          <path
            d="M0,0 C-18,-18 -34,-6 -24,6 C-16,14 -4,4 0,0 Z"
            fill="#FFFDFD"
            stroke="#E7AEC4"
            strokeWidth="1.4"
          />
          <path
            d="M0,0 C18,-18 34,-6 24,6 C16,14 4,4 0,0 Z"
            fill="#FFFDFD"
            stroke="#E7AEC4"
            strokeWidth="1.4"
          />
          <path d="M-2,2 C-10,16 -16,28 -22,34" fill="none" stroke="#FFFDFD" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M2,2 C10,16 16,28 22,34" fill="none" stroke="#FFFDFD" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M-2,2 C-10,16 -16,28 -22,34" fill="none" stroke="#E7AEC4" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M2,2 C10,16 16,28 22,34" fill="none" stroke="#E7AEC4" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="0" cy="0" r="4.5" fill="#FFFDFD" stroke="#E7AEC4" strokeWidth="1.4" />
        </g>
      );
      return (
        <g>
          {renderBow(cx + 42, pad + 62, 0.55, 14)}
          {renderBow(cx - 56, cy - 35, 0.6, -12)}
          {renderBow(cx + 8, cy + 14, 1.05, -4)}
          {renderBow(cx - 52, cy + 125, 0.62, 10)}
          {renderBow(cx + 56, cy + 115, 0.58, -16)}
          {renderBow(cx - 4, pad + H - 68, 0.7, 5)}
        </g>
      );
    }

    case 'strawberry-milk': {
      const renderBerry = (bx: number, by: number, scale: number, rot: number) => (
        <g transform={`translate(${bx}, ${by}) rotate(${rot}) scale(${scale})`}>
          <path
            d="M0,-12 C11,-12 14,-2 8,10 C4,16 -4,16 -8,10 C-14,-2 -11,-12 0,-12 Z"
            fill="#F47CA6"
            stroke="#D64D80"
            strokeWidth="1.2"
          />
          <path d="M-8,-12 Q-4,-18 0,-12 Q4,-18 8,-12 Q0,-8 -8,-12 Z" fill="#8CC49B" />
          <circle cx="-3" cy="-3" r="1.1" fill="#FFFDFD" />
          <circle cx="3" cy="-2" r="1.1" fill="#FFFDFD" />
          <circle cx="0" cy="4" r="1.1" fill="#FFFDFD" />
          <circle cx="-4" cy="5" r="1" fill="#FFFDFD" />
          <circle cx="4" cy="6" r="1" fill="#FFFDFD" />
        </g>
      );
      return (
        <g>
          {renderBerry(cx + 58, pad + 64, 0.85, 15)}
          {renderBerry(cx - 64, cy - 30, 0.95, -18)}
          {renderBerry(cx + 22, cy + 10, 1.15, 8)}
          {renderBerry(cx - 44, cy + 95, 1.0, 14)}
          {renderBerry(cx + 58, cy + 135, 0.9, -12)}
          {renderBerry(cx - 10, pad + H - 64, 0.95, 4)}
          <circle cx={cx - 24} cy={cy - 54} r="4" fill="#FAD4E2" />
          <circle cx={cx + 68} cy={cy - 18} r="5" fill="#FAD4E2" />
          <circle cx={cx + 10} cy={cy + 84} r="4.5" fill="#FAD4E2" />
          <circle cx={cx - 68} cy={pad + H - 84} r="4" fill="#FAD4E2" />
        </g>
      );
    }

    case 'cloud-tulip': {
      const renderCloud = (kx: number, ky: number, scale: number) => (
        <g transform={`translate(${kx}, ${ky}) scale(${scale})`}>
          <path
            d="M-24,8 C-30,8 -34,2 -30,-3 C-28,-8 -21,-9 -17,-6 C-14,-15 -2,-18 6,-11 C13,-14 22,-8 20,0 C26,1 27,8 20,8 Z"
            fill="#FFFDFD"
            opacity="0.92"
          />
        </g>
      );
      const renderTulip = (tx: number, ty: number, scale: number, rot: number) => (
        <g transform={`translate(${tx}, ${ty}) rotate(${rot}) scale(${scale})`}>
          <path d="M0,4 Q2,20 0,34" stroke="#85B89A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M0,26 Q-12,18 -10,12 Q-2,18 0,26 Z" fill="#9BC8AE" />
          <path
            d="M-9,-10 C-9,-2 0,6 0,6 C0,6 9,-2 9,-10 C5,-4 3,-12 0,-15 C-3,-12 -5,-4 -9,-10 Z"
            fill="#F49EC0"
          />
        </g>
      );
      return (
        <g>
          {renderCloud(cx + 48, pad + 70, 0.9)}
          {renderCloud(cx - 48, cy - 12, 1.0)}
          {renderCloud(cx + 42, cy + 120, 0.95)}
          {renderTulip(cx + 12, cy + 28, 1.25, -8)}
          {renderTulip(cx - 56, cy + 115, 0.95, 14)}
          {renderTulip(cx + 58, pad + H - 85, 0.9, -15)}
        </g>
      );
    }

    case 'teddy-daisy': {
      const renderDaisy = (dx: number, dy: number, scale: number) => (
        <g transform={`translate(${dx}, ${dy}) scale(${scale})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-10"
              rx="4.2"
              ry="7.5"
              fill="#FFFFFF"
              stroke="#E9DDD8"
              strokeWidth="0.7"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="5.5" fill="#F9D98C" />
        </g>
      );
      return (
        <g>
          {renderDaisy(cx + 56, pad + 64, 0.8)}
          {renderDaisy(cx - 60, cy - 28, 0.9)}
          {renderDaisy(cx + 54, cy + 96, 0.85)}
          {renderDaisy(cx - 52, pad + H - 84, 0.95)}
          {/* Minimalist cute teddy line art */}
          <g transform={`translate(${cx}, ${cy + 24})`}>
            <circle cx="-18" cy="-18" r="8" fill="#E8C9B5" stroke="#8F6B58" strokeWidth="1.5" />
            <circle cx="18" cy="-18" r="8" fill="#E8C9B5" stroke="#8F6B58" strokeWidth="1.5" />
            <ellipse cx="0" cy="2" rx="26" ry="23" fill="#F0D7C6" stroke="#8F6B58" strokeWidth="1.5" />
            <ellipse cx="0" cy="7" rx="11" ry="8" fill="#FFFDFD" />
            <circle cx="-9" cy="-4" r="2.2" fill="#4A352B" />
            <circle cx="9" cy="-4" r="2.2" fill="#4A352B" />
            <ellipse cx="-14" cy="2" rx="3.5" ry="2" fill="#F4A8C0" opacity="0.8" />
            <ellipse cx="14" cy="2" rx="3.5" ry="2" fill="#F4A8C0" opacity="0.8" />
            <ellipse cx="0" cy="4" rx="3" ry="2" fill="#4A352B" />
            <path d="M-3,8 Q0,11 3,8" fill="none" stroke="#4A352B" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case 'y2k-chrome-star': {
      return (
        <g>
          {/* Chrome orbital swooshes */}
          <path
            d={`M${pad + 24},${cy + 90} C${cx - 40},${cy - 40} ${cx + 60},${cy - 60} ${pad + W - 20},${cy - 110}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            opacity="0.85"
          />
          <path
            d={`M${pad + 24},${cy + 90} C${cx - 40},${cy - 40} ${cx + 60},${cy - 60} ${pad + W - 20},${cy - 110}`}
            fill="none"
            stroke="#9E97B4"
            strokeWidth="1.4"
            opacity="0.8"
          />
          <ellipse
            cx={cx}
            cy={cy + 6}
            rx="72"
            ry="24"
            transform={`rotate(-22 ${cx} ${cy + 6})`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            opacity="0.9"
          />
          {/* Main Y2K silver star */}
          <g transform={`translate(${cx}, ${cy + 6})`}>
            <path
              d="M0,-44 L11,-13 L44,-13 L18,7 L28,39 L0,20 L-28,39 L-18,7 L-44,-13 L-11,-13 Z"
              fill="#F5F3FA"
              stroke="#9D96B2"
              strokeWidth="1.6"
            />
            <path
              d="M0,-32 L7,-9 L30,-9 L12,5 L19,27 L0,14 L-19,27 L-12,5 L-30,-9 L-7,-9 Z"
              fill="#FFFFFF"
              opacity="0.7"
            />
          </g>
          {/* 4-point sparkles */}
          {[
            [cx + 54, pad + 68, 13],
            [cx - 58, cy - 42, 11],
            [cx - 48, cy + 115, 14],
            [cx + 56, pad + H - 82, 10],
          ].map(([sx, sy, sr], idx) => (
            <path
              key={idx}
              d={`M${sx},${sy - sr} Q${sx},${sy} ${sx + sr},${sy} Q${sx},${sy} ${sx},${sy + sr} Q${sx},${sy} ${sx - sr},${sy} Q${sx},${sy} ${sx},${sy - sr} Z`}
              fill="#FFFFFF"
              stroke="#9E97B4"
              strokeWidth="1"
            />
          ))}
        </g>
      );
    }

    case 'y2k-cyber-heart': {
      return (
        <g>
          {/* Cyber Butterfly */}
          <g transform={`translate(${cx}, ${cy - 4})`}>
            <path
              d="M0,0 C-18,-32 -54,-34 -50,-4 C-48,14 -24,18 -4,8 C-26,18 -38,34 -24,42 C-12,48 -2,32 0,14 Z"
              fill="#F4ECFE"
              stroke="#8E79B8"
              strokeWidth="1.6"
            />
            <path
              d="M0,0 C18,-32 54,-34 50,-4 C48,14 24,18 4,8 C26,18 38,34 24,42 C12,48 2,32 0,14 Z"
              fill="#F4ECFE"
              stroke="#8E79B8"
              strokeWidth="1.6"
            />
            <ellipse cx="0" cy="6" rx="3" ry="18" fill="#8E79B8" />
          </g>
          {/* Y2K tribal hearts */}
          <path
            d={`M${cx - 48},${cy + 106} C${cx - 60},${cy + 94} ${cx - 72},${cy + 108} ${cx - 48},${cy + 126} C${cx - 24},${cy + 108} ${cx - 36},${cy + 94} ${cx - 48},${cy + 106} Z`}
            fill="#FFFFFF"
            stroke="#B48AC9"
            strokeWidth="1.4"
          />
          <path
            d={`M${cx + 48},${pad + 68} C${cx + 38},${pad + 58} ${cx + 28},${pad + 70} ${cx + 48},${pad + 84} C${cx + 68},${pad + 70} ${cx + 58},${pad + 58} ${cx + 48},${pad + 68} Z`}
            fill="#FFFFFF"
            stroke="#B48AC9"
            strokeWidth="1.3"
          />
          <path
            d={`M${pad + 20},${cy + 78} Q${cx},${cy + 150} ${pad + W - 20},${cy + 88}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            opacity="0.8"
          />
        </g>
      );
    }

    case 'minimal-ribbed': {
      const ribs: number[] = [];
      for (let rx = pad + 18; rx <= pad + W - 18; rx += 14) {
        ribs.push(rx);
      }
      return (
        <g opacity="0.55">
          {ribs.map((rx) => (
            <line
              key={rx}
              x1={rx}
              y1={pad + 14}
              x2={rx}
              y2={pad + H - 14}
              stroke="#D8C4CE"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    }

    case 'minimal-pearl-frame': {
      return (
        <g>
          <rect
            x={pad + 12}
            y={pad + 12}
            width={W - 24}
            height={H - 24}
            rx={30}
            fill="none"
            stroke="#C7B2D3"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
        </g>
      );
    }

    case 'rose-quartz-marble': {
      return (
        <g opacity="0.65">
          <path
            d={`M${pad + 10},${cy - 80} Q${cx - 20},${cy - 20} ${pad + W - 10},${cy + 20}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <path
            d={`M${pad + 15},${cy + 60} Q${cx + 30},${cy + 20} ${pad + W - 15},${cy + 140}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
          <path
            d={`M${pad + 30},${pad + H - 120} Q${cx},${cy + 80} ${pad + W - 20},${cy + 60}`}
            fill="none"
            stroke="#D9A3B8"
            strokeWidth="1.4"
          />
        </g>
      );
    }

    default:
      return null;
  }
}

export const PhoneTryOnRenderer: React.FC<PhoneTryOnRendererProps> = ({
  phone,
  phoneColor,
  phoneCase,
  view = 'back',
  className = '',
  showShadow = true,
  svgRef,
}) => {
  const uid = useId().replace(/:/g, '');
  const W = phone.widthRatio;
  const H = phone.heightRatio;
  const R = phone.cornerRadius;
  const PAD = 22;
  const totalW = W + PAD * 2;
  const totalH = H + PAD * 2;

  const camBox = getCameraBox(phone, PAD);
  const caseOffset = 5.5;
  const caseBezelWidth = 3.5;

  const backGradId = `back-grad-${uid}`;
  const caseGradId = `case-grad-${uid}`;
  const sheenGradId = `sheen-grad-${uid}`;
  const camCutoutMaskId = `cam-mask-${uid}`;
  const caseClipId = `case-clip-${uid}`;
  const screenWallpaperId = `wallpaper-${uid}`;

  const renderSideButtons = (isWithCase: boolean) => {
    const buttonFill = isWithCase && phoneCase ? phoneCase.visual.cameraBezelColor : phoneColor.frameHex;
    const xLeft = isWithCase && phoneCase ? PAD - caseOffset - 2.5 : PAD - 2.5;
    const xRight = isWithCase && phoneCase ? PAD + W + caseOffset - 0.5 : PAD + W - 0.5;
    return (
      <g>
        {/* Left: Action / Mute + Volume Up + Volume Down */}
        <rect x={xLeft} y={PAD + 94} width="3" height="18" rx="1.5" fill={buttonFill} />
        <rect x={xLeft} y={PAD + 128} width="3" height="36" rx="1.5" fill={buttonFill} />
        <rect x={xLeft} y={PAD + 174} width="3" height="36" rx="1.5" fill={buttonFill} />
        {/* Right: Power button */}
        <rect x={xRight} y={PAD + 142} width="3" height="52" rx="1.5" fill={buttonFill} />
      </g>
    );
  };

  if (view === 'front') {
    const screenPad = 8;
    const screenW = W - screenPad * 2;
    const screenH = H - screenPad * 2;
    const screenR = Math.max(R - 7, 10);

    return (
      <svg
        ref={svgRef}
        viewBox={`0 0 ${totalW} ${totalH}`}
        className={`select-none ${className}`}
        role="img"
        aria-label={`Mặt trước ${phone.name}${phoneCase ? ` lắp ốp ${phoneCase.name}` : ''}`}
      >
        <defs>
          <linearGradient id={screenWallpaperId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE6EF" />
            <stop offset="50%" stopColor="#EDE4FC" />
            <stop offset="100%" stopColor="#FDF8FA" />
          </linearGradient>
          <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {showShadow && (
          <ellipse cx={totalW / 2} cy={PAD + H + 8} rx={W * 0.42} ry="8" fill="#241722" opacity="0.12" />
        )}

        {renderSideButtons(Boolean(phoneCase))}

        {/* Case Bumper Wrapping Front Edge */}
        {phoneCase && (
          <g>
            <rect
              x={PAD - caseOffset}
              y={PAD - caseOffset}
              width={W + caseOffset * 2}
              height={H + caseOffset * 2}
              rx={R + caseOffset}
              fill={phoneCase.visual.bumperColor}
              fillOpacity={phoneCase.visual.bumperOpacity}
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Phone Frame */}
        <rect
          x={PAD}
          y={PAD}
          width={W}
          height={H}
          rx={R}
          fill="#16141A"
          stroke={phoneColor.frameHex}
          strokeWidth="2.5"
        />

        {/* Display Screen */}
        <rect
          x={PAD + screenPad}
          y={PAD + screenPad}
          width={screenW}
          height={screenH}
          rx={screenR}
          fill={`url(#${screenWallpaperId})`}
        />

        {/* Decorative lockscreen blobs */}
        <circle cx={PAD + W * 0.32} cy={PAD + H * 0.38} r={74} fill="#F7C5DA" opacity="0.45" />
        <circle cx={PAD + W * 0.7} cy={PAD + H * 0.62} r={82} fill="#D5C4F7" opacity="0.45" />

        {/* Lockscreen typography */}
        <text
          x={totalW / 2}
          y={PAD + 64}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#6B5668"
        >
          Thứ Ba, 8 Tháng 12
        </text>
        <text
          x={totalW / 2}
          y={PAD + 112}
          textAnchor="middle"
          fontSize="44"
          fontWeight="700"
          fill="#241722"
          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          10:08
        </text>

        {/* Charmorra Preview Pill on Screen */}
        <text
          x={totalW / 2}
          y={PAD + H - 46}
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1.6"
          fill="#8C64D8"
        >
          CHARMORRA
        </text>

        {/* Home indicator bar */}
        <rect
          x={totalW / 2 - 44}
          y={PAD + H - 20}
          width="88"
          height="4"
          rx="2"
          fill="#241722"
          opacity="0.35"
        />

        {/* Front Camera Cutout */}
        {phone.frontCutout === 'dynamic-island' && (
          <g>
            <rect x={totalW / 2 - 34} y={PAD + 18} width="68" height="19" rx="9.5" fill="#121015" />
            <circle cx={totalW / 2 + 18} cy={PAD + 27.5} r="4.5" fill="#1E2538" />
          </g>
        )}
        {phone.frontCutout === 'notch-narrow' && (
          <path
            d={`M${totalW / 2 - 46},${PAD + screenPad} L${totalW / 2 + 46},${PAD + screenPad} L${totalW / 2 + 40},${PAD + screenPad + 20} Q${totalW / 2 + 38},${PAD + screenPad + 24} ${totalW / 2 + 32},${PAD + screenPad + 24} L${totalW / 2 - 32},${PAD + screenPad + 24} Q${totalW / 2 - 38},${PAD + screenPad + 24} ${totalW / 2 - 40},${PAD + screenPad + 20} Z`}
            fill="#16141A"
          />
        )}
        {phone.frontCutout === 'notch-wide' && (
          <path
            d={`M${totalW / 2 - 60},${PAD + screenPad} L${totalW / 2 + 60},${PAD + screenPad} L${totalW / 2 + 54},${PAD + screenPad + 20} Q${totalW / 2 + 52},${PAD + screenPad + 24} ${totalW / 2 + 46},${PAD + screenPad + 24} L${totalW / 2 - 46},${PAD + screenPad + 24} Q${totalW / 2 - 52},${PAD + screenPad + 24} ${totalW / 2 - 54},${PAD + screenPad + 20} Z`}
            fill="#16141A"
          />
        )}
        {phone.frontCutout === 'punch-hole' && (
          <g>
            <circle cx={totalW / 2} cy={PAD + 22} r="6" fill="#121015" />
            <circle cx={totalW / 2} cy={PAD + 22} r="2.5" fill="#1F293D" />
          </g>
        )}

        {/* Glass sheen */}
        <rect
          x={PAD + screenPad}
          y={PAD + screenPad}
          width={screenW}
          height={screenH}
          rx={screenR}
          fill={`url(#${sheenGradId})`}
          pointerEvents="none"
        />
      </svg>
    );
  }

  // BACK VIEW (Primary Try-On View)
  const caseX = PAD - caseOffset;
  const caseY = PAD - caseOffset;
  const caseW = W + caseOffset * 2;
  const caseH = H + caseOffset * 2;
  const caseR = R + caseOffset;

  const magsafeY = Math.max(PAD + H * 0.51, camBox.y + camBox.h + 72);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${totalW} ${totalH}`}
      className={`select-none ${className}`}
      role="img"
      aria-label={`Mặt sau ${phone.name}${phoneCase ? ` lắp ốp ${phoneCase.name}` : ''}`}
    >
      <defs>
        <linearGradient id={backGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={phoneColor.backHex} />
          <stop offset="100%" stopColor={phoneColor.cameraIslandHex} />
        </linearGradient>

        {phoneCase && (
          <linearGradient id={caseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={phoneCase.visual.baseFill} />
            <stop offset="100%" stopColor={phoneCase.visual.secondaryFill} />
          </linearGradient>
        )}

        <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.16" />
        </linearGradient>

        {/* Camera Cutout Mask: Cuts exact camera area out of the case back */}
        <mask id={camCutoutMaskId}>
          <rect x="0" y="0" width={totalW} height={totalH} fill="white" />
          {camBox.type === 'flush-samsung' ? (
            <>
              <circle cx={camBox.x + 19} cy={camBox.y + 20} r="15" fill="black" />
              <circle cx={camBox.x + 19} cy={camBox.y + 56} r="15" fill="black" />
              <circle cx={camBox.x + 19} cy={camBox.y + 92} r="15" fill="black" />
              {phone.cameraLayout === 'samsung-ultra' ? (
                <>
                  <circle cx={camBox.x + 52} cy={camBox.y + 38} r="11.5" fill="black" />
                  <circle cx={camBox.x + 52} cy={camBox.y + 66} r="7" fill="black" />
                  <circle cx={camBox.x + 52} cy={camBox.y + 92} r="11.5" fill="black" />
                </>
              ) : (
                <circle cx={camBox.x + 45} cy={camBox.y + 56} r="7" fill="black" />
              )}
            </>
          ) : (
            <rect
              x={camBox.x - 2}
              y={camBox.y - 2}
              width={camBox.w + 4}
              height={camBox.h + 4}
              rx={camBox.r + 2}
              fill="black"
            />
          )}
        </mask>

        <clipPath id={caseClipId}>
          <rect x={PAD} y={PAD} width={W} height={H} rx={R} />
        </clipPath>
      </defs>

      {/* Soft Drop Shadow */}
      {showShadow && (
        <ellipse cx={totalW / 2} cy={PAD + H + 8} rx={W * 0.42} ry="8" fill="#241722" opacity="0.12" />
      )}

      {/* Side Hardware Buttons */}
      {renderSideButtons(Boolean(phoneCase))}

      {/* LAYER 1: PHONE CHASSIS & BACK GLASS */}
      <rect
        x={PAD}
        y={PAD}
        width={W}
        height={H}
        rx={R}
        fill={`url(#${backGradId})`}
        stroke={phoneColor.frameHex}
        strokeWidth="2.5"
      />

      {/* Brand Mark on Phone Back (visible through clear/translucent cases!) */}
      {phone.brand === 'Apple' ? (
        <g transform={`translate(${totalW / 2}, ${PAD + H * 0.51})`} fill={phoneColor.logoHex} opacity="0.88">
          <path d="M0,-14 C3,-19 8,-21 8,-21 C8,-21 9,-15 5,-11 C2,-8 -2,-9 -2,-9 C-2,-9 -2,-12 0,-14 Z" />
          <path d="M-12,-4 C-15,-4 -20,0 -20,9 C-20,18 -13,28 -8,28 C-5,28 -3,26 0,26 C3,26 5,28 8,28 C13,28 19,19 19,14 C19,14 12,11 12,3 C12,-3 17,-6 17,-6 C17,-6 14,-11 9,-11 C5,-11 3,-9 0,-9 C-3,-9 -6,-11 -12,-4 Z" />
        </g>
      ) : (
        <text
          x={totalW / 2}
          y={PAD + H * 0.65}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          letterSpacing="3"
          fill={phoneColor.logoHex}
          opacity="0.8"
        >
          SAMSUNG
        </text>
      )}

      {/* LAYER 2: SYNCHRONIZED PHONE CASE OVERLAY */}
      {phoneCase && (
        <g>
          {/* Outer Bumper Rim */}
          <rect
            x={caseX}
            y={caseY}
            width={caseW}
            height={caseH}
            rx={caseR}
            fill={phoneCase.visual.bumperColor}
            fillOpacity={phoneCase.visual.bumperOpacity}
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          {/* Masked Case Back Surface (same coordinate system, exact camera cutout!) */}
          <g mask={`url(#${camCutoutMaskId})`}>
            <rect
              x={PAD}
              y={PAD}
              width={W}
              height={H}
              rx={R}
              fill={`url(#${caseGradId})`}
              fillOpacity={phoneCase.visual.backOpacity}
            />

            {/* Case Pattern / Artwork Layer clipped to case back */}
            <g clipPath={`url(#${caseClipId})`}>
              <CasePatternArtwork
                patternId={phoneCase.visual.patternId}
                W={W}
                H={H}
                pad={PAD}
                accentTextColor={phoneCase.visual.accentTextColor}
              />

              {/* MagSafe Magnetic Alignment Ring */}
              {phoneCase.magsafe && phoneCase.visual.magsafeRingColor && (
                <g opacity={phoneCase.visual.finish === 'matte' ? 0.55 : 0.78}>
                  <circle
                    cx={totalW / 2}
                    cy={magsafeY}
                    r={45}
                    fill="none"
                    stroke={phoneCase.visual.magsafeRingColor}
                    strokeWidth="7"
                  />
                  <circle
                    cx={totalW / 2}
                    cy={magsafeY}
                    r={45}
                    fill="none"
                    stroke="#CBBAD8"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <rect
                    x={totalW / 2 - 3.5}
                    y={magsafeY + 54}
                    width="7"
                    height="18"
                    rx="3.5"
                    fill={phoneCase.visual.magsafeRingColor}
                  />
                </g>
              )}

              {/* Subtle Charmorra Boutique Signature Stamp */}
              <text
                x={totalW / 2}
                y={PAD + H - 22}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="2.2"
                fill={phoneCase.visual.accentTextColor}
                opacity="0.72"
              >
                CHARMORRA
              </text>

              {/* Specular Studio Light Streak */}
              {phoneCase.visual.finish !== 'matte' && (
                <rect
                  x={PAD}
                  y={PAD}
                  width={W}
                  height={H}
                  rx={R}
                  fill={`url(#${sheenGradId})`}
                  pointerEvents="none"
                />
              )}
            </g>
          </g>

          {/* Inner Bumper Edge Highlight */}
          <rect
            x={PAD}
            y={PAD}
            width={W}
            height={H}
            rx={R}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Raised Camera Protection Lip Bezel */}
          {camBox.type === 'flush-samsung' ? (
            <g fill="none" stroke={phoneCase.visual.cameraBezelColor} strokeWidth="2.4">
              <circle cx={camBox.x + 19} cy={camBox.y + 20} r="15.5" />
              <circle cx={camBox.x + 19} cy={camBox.y + 56} r="15.5" />
              <circle cx={camBox.x + 19} cy={camBox.y + 92} r="15.5" />
            </g>
          ) : (
            <rect
              x={camBox.x - caseBezelWidth / 2}
              y={camBox.y - caseBezelWidth / 2}
              width={camBox.w + caseBezelWidth}
              height={camBox.h + caseBezelWidth}
              rx={camBox.r + 2}
              fill="none"
              stroke={phoneCase.visual.cameraBezelColor}
              strokeWidth={caseBezelWidth}
            />
          )}
        </g>
      )}

      {/* LAYER 3: EXACT PHONE CAMERA HARDWARE (Always sharp on top inside cutout) */}
      <PhoneCameraModule phone={phone} phoneColor={phoneColor} box={camBox} />
    </svg>
  );
};
