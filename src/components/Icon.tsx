import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { colors } from '@/theme/tokens';

// Icons redrawn from the prototype's SVGs. Stroke color comes from the theme.
export type IconName =
  | 'share'
  | 'back'
  | 'close'
  | 'search'
  | 'check'
  | 'chevron'
  | 'drag'
  | 'turns'
  | 'wallet'
  | 'people'
  | 'cupboard'
  | 'box'
  | 'checkCircle'
  | 'settings'
  | 'lock'
  | 'external'
  | 'chevronUp'
  | 'chevronDown'
  | 'question'
  | 'pass'
  | 'arrow'
  | 'laundry-tub'
  | 'toilet-paper'
  | 'paper-towels'
  | 'dish-soap'
  | 'trash-bags'
  | 'laundry-pods'
  | 'hand-soap';

type Props = { name: IconName; size?: number; color?: string };

export function Icon({ name, size = 24, color = colors.text }: Props) {
  const s = { stroke: color, fill: 'none' as const, strokeWidth: 2 };
  const round = { strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  switch (name) {
    case 'share':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path d="M12 15 V4 M7.5 8.5 L12 4 L16.5 8.5 M5 13 V19 H19 V13" {...s} strokeWidth={2.2} {...round} />
        </Svg>
      );
    case 'back':
      return (
        <Svg width={size} height={size} viewBox="0 0 14 14">
          <Path d="M9 2 L4 7 L9 12" {...s} />
        </Svg>
      );
    case 'close':
      return (
        <Svg width={size} height={size} viewBox="0 0 12 12">
          <Path d="M1 1 L11 11 M11 1 L1 11" {...s} />
        </Svg>
      );
    case 'search':
      return (
        <Svg width={size} height={size} viewBox="0 0 18 18">
          <Circle cx="7.5" cy="7.5" r="5.5" {...s} />
          <Path d="M12 12 L16.5 16.5" {...s} />
        </Svg>
      );
    case 'check':
      return (
        <Svg width={size} height={size} viewBox="0 0 16 14">
          <Path d="M1.5 7.5 L6 12 L14.5 2" {...s} strokeWidth={2.2} />
        </Svg>
      );
    case 'chevron':
      return (
        <Svg width={size} height={size} viewBox="0 0 10 16">
          <Path d="M2 2 L8 8 L2 14" {...s} />
        </Svg>
      );
    case 'drag':
      return (
        <Svg width={size} height={size} viewBox="0 0 12 18">
          {[3, 9].map((cx) =>
            [3, 9, 15].map((cy) => <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill={color} />),
          )}
        </Svg>
      );
    case 'turns':
      return (
        <Svg width={size} height={size} viewBox="0 0 20 20">
          <Path d="M16 7 A7 7 0 0 0 4 6 M4 13 A7 7 0 0 0 16 14" {...s} {...round} />
          <Path d="M16 2.5 L16 7 L11.5 7 M4 17.5 L4 13 L8.5 13" {...s} {...round} />
        </Svg>
      );
    case 'wallet':
      return (
        <Svg width={size} height={size} viewBox="0 0 20 20">
          <Path d="M3 5 L14 3 L14 6" {...s} strokeLinejoin="round" />
          <Rect x="3" y="6" width="14" height="11" rx="2" {...s} />
          <Rect x="11" y="9.5" width="6" height="4" rx="1" {...s} />
        </Svg>
      );
    case 'people':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle cx="9" cy="8" r="3.2" {...s} />
          <Path d="M3 19 C3 15 6 13.5 9 13.5 C12 13.5 15 15 15 19" {...s} {...round} />
          <Circle cx="16.5" cy="8.5" r="2.6" {...s} />
          <Path d="M16 13.5 C19 13.5 21 15 21 18.5" {...s} {...round} />
        </Svg>
      );
    case 'cupboard':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Rect x="4" y="3" width="16" height="18" rx="2" {...s} />
          <Path d="M4 11 H20 M10 7 H14 M10 15 H14" {...s} {...round} />
        </Svg>
      );
    case 'box':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path d="M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5Z M4 7.5 L12 12 L20 7.5 M12 12 V21" {...s} {...round} />
        </Svg>
      );
    case 'checkCircle':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="9.5" {...s} />
          <Path d="M7.5 12.5 L10.5 15.5 L16.5 9" {...s} strokeWidth={2.2} {...round} />
        </Svg>
      );
    case 'settings':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="3" {...s} strokeWidth={1.9} />
          <Path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
            {...s}
            strokeWidth={1.9}
            {...round}
          />
        </Svg>
      );
    case 'lock':
      return (
        <Svg width={size} height={size} viewBox="0 0 12 13">
          <Rect x="1.5" y="5.5" width="9" height="6.5" rx="1.5" {...s} strokeWidth={1.6} />
          <Path d="M3.5 5.5 V4 a2.5 2.5 0 0 1 5 0 V5.5" {...s} strokeWidth={1.6} {...round} />
        </Svg>
      );
    case 'external':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path d="M14 4 H20 V10 M20 4 L11 13 M18 14 V20 H4 V6 H10" {...s} strokeWidth={2.4} {...round} />
        </Svg>
      );
    case 'chevronUp':
      return (
        <Svg width={size} height={(size * 8) / 12} viewBox="0 0 12 8">
          <Path d="M1 6.5 L6 1.5 L11 6.5" {...s} {...round} />
        </Svg>
      );
    case 'chevronDown':
      return (
        <Svg width={size} height={(size * 8) / 12} viewBox="0 0 12 8">
          <Path d="M1 1.5 L6 6.5 L11 1.5" {...s} {...round} />
        </Svg>
      );
    case 'question':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="9" {...s} />
          <Path d="M9.5 9.5 a2.6 2.6 0 1 1 3.6 2.4 c-0.8 0.4 -1.1 1 -1.1 1.8" {...s} {...round} />
          <Circle cx="12" cy="17" r="0.6" fill={color} stroke={color} strokeWidth={1.4} />
        </Svg>
      );
    case 'pass':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path d="M5 5 L15 12 L5 19Z M19 5 V19" {...s} {...round} />
        </Svg>
      );
    case 'arrow':
      return (
        <Svg width={size} height={(size * 14) / 16} viewBox="0 0 16 14">
          <Path d="M1 7 H14 M9 2 L14 7 L9 12" {...s} {...round} />
        </Svg>
      );
    case 'laundry-tub':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Path d="M7 11 H25 L23 28 H9 Z" {...s} {...round} />
          <Path d="M10 11 V6 H22 V11" {...s} {...round} />
          <Circle cx="16" cy="19" r="3.5" {...s} />
        </Svg>
      );
    case 'toilet-paper':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Rect x="5" y="6" width="16" height="20" rx="3" {...s} />
          <Ellipse cx="13" cy="6" rx="8" ry="3" {...s} />
          <Path d="M21 14 L27 14 L27 27 L21 22" {...s} strokeLinejoin="round" />
        </Svg>
      );
    case 'paper-towels':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Rect x="4" y="7" width="24" height="5" rx="2.5" {...s} />
          <Rect x="4" y="14" width="24" height="5" rx="2.5" {...s} />
          <Rect x="4" y="21" width="24" height="5" rx="2.5" {...s} />
        </Svg>
      );
    case 'dish-soap':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Path d="M12 5 C12 5 5 13 5 18 a7 7 0 0 0 14 0 C19 13 12 5 12 5Z" {...s} />
          <Path d="M23 12 C23 12 19 17 19 20 a4 4 0 0 0 8 0 C27 17 23 12 23 12Z" {...s} />
        </Svg>
      );
    case 'trash-bags':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Path d="M6 9 L26 9 M12 9 L12 5 L20 5 L20 9 M8 9 L10 27 L22 27 L24 9" {...s} strokeLinejoin="round" />
          <Path d="M13.5 14 L14 23 M18.5 14 L18 23" {...s} />
        </Svg>
      );
    case 'laundry-pods':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Path d="M11 5 L5 9 L7 15 L10 14 L10 27 L22 27 L22 14 L25 15 L27 9 L21 5 Q16 9 11 5Z" {...s} strokeLinejoin="round" />
        </Svg>
      );
    case 'hand-soap':
      return (
        <Svg width={size} height={size} viewBox="0 0 32 32">
          <Path
            d="M10 16 L10 8 a2 2 0 0 1 4 0 L14 15 M14 14 L14 6 a2 2 0 0 1 4 0 L18 15 M18 14 L18 8 a2 2 0 0 1 4 0 L22 18 C22 24 19 28 15 28 C11 28 9 25 7 21 L5 17 a2 2 0 0 1 3.5 -2 L10 18"
            {...s}
            {...round}
          />
        </Svg>
      );
  }
}
