import { Box } from 'lucide-react';

/**
 * Renders crisp, recognizable custom vector emblems for creative & 3D software.
 * Falls back to a clean Box icon for any newly added custom software key.
 */
export default function SoftwareIcon({ iconKey, className = 'h-10 w-10' }) {
  switch (iconKey) {
    case 'photoshop':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#001E36"
            stroke="#31A8FF"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#31A8FF"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      );

    case 'illustrator':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#330000"
            stroke="#FF9A00"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#FF9A00"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="-0.5"
          >
            Ai
          </text>
        </svg>
      );

    case 'after-effects':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#00005B"
            stroke="#9999FF"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="-0.5"
          >
            Ae
          </text>
        </svg>
      );

    case 'coreldraw':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#082419"
            stroke="#59D64D"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          {/* Stylized Corel vector pen / prism */}
          <path
            d="M24 10L34 22L27.5 34H20.5L14 22L24 10Z"
            fill="#59D64D"
            fillOpacity="0.2"
            stroke="#6AE85C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 10V23M20.5 34H27.5M22 37H26"
            stroke="#6AE85C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="23.5" r="2.2" fill="#EAF8FF" />
        </svg>
      );

    case 'blender':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#091B2C"
            stroke="#EA7600"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          {/* Iconic tri-spoke 3D ring */}
          <circle
            cx="26"
            cy="26"
            r="9"
            stroke="#EA7600"
            strokeWidth="3.2"
          />
          <circle cx="26" cy="26" r="3.6" fill="#21D4E5" />
          <path
            d="M15 20L24 15M12 27H20M17 34L22 30"
            stroke="#EA7600"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'substance-painter':
      return (
        <svg
          viewBox="0 0 48 48"
          className={className}
          aria-hidden="true"
          fill="none"
        >
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#07221B"
            stroke="#36E0C2"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
          <polygon
            points="24,10 36,17 36,31 24,38 12,31 12,17"
            fill="#36E0C2"
            fillOpacity="0.16"
            stroke="#36E0C2"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#EAF8FF"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="13.5"
          >
            Pt
          </text>
        </svg>
      );

    default:
      return (
        <div
          className={`flex items-center justify-center rounded-xl border border-[#21D4E5]/40 bg-[#0878C9]/20 text-[#21D4E5] ${className}`}
          aria-hidden="true"
        >
          <Box className="h-5 w-5" />
        </div>
      );
  }
}
