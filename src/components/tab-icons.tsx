/**
 * Icons for the phone tab bar, drawn for BookLab rather than taken from an
 * icon set. Each is two layers on a 24px grid: a soft base and solid detail,
 * both in `currentColor`, so a tab only has to change its text colour to
 * light up. Decorative; the tab's label carries the meaning.
 */
export type TabIcon = (props: { className?: string }) => React.JSX.Element;

function Icon({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

/** A house. */
export const HomeIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <path fill="currentColor" opacity=".28" d="M5 11.200V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7.800L12 5Z" />
    <path fill="currentColor" d="M12 2.600a1.600 1.600 0 0 1 1.050.390l8.300 7.200a1.150 1.150 0 0 1-1.510 1.740L12 5.140 4.160 11.930a1.150 1.150 0 1 1-1.510-1.740l8.300-7.200A1.600 1.600 0 0 1 12 2.600Z" />
    <path fill="currentColor" d="M10 21v-4.500a2 2 0 0 1 4 0V21Z" />
  </Icon>
);

/** A door standing open: book a room. */
export const BookRoomIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <path fill="currentColor" opacity=".28" d="M6 4.500A1.500 1.500 0 0 1 7.500 3h9A1.500 1.500 0 0 1 18 4.500V21H6Z" />
    <path fill="currentColor" d="M9.500 3 16 5.200a1.500 1.500 0 0 1 1 1.420V21l-7.500-2.300Z" />
    <circle cx="14.600" cy="13" r="1.150" fill="#fff" />
    <rect fill="currentColor" x="3.500" y="19.800" width="17" height="2.200" rx="1.100" />
  </Icon>
);

/** A wall calendar. */
export const CalendarIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <rect fill="currentColor" opacity=".28" x="3.500" y="5" width="17" height="16" rx="3" />
    <path fill="currentColor" d="M3.500 8a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v2h-17Z" />
    <rect fill="currentColor" x="7" y="2.500" width="2.200" height="5" rx="1.100" />
    <rect fill="currentColor" x="14.800" y="2.500" width="2.200" height="5" rx="1.100" />
    <rect fill="currentColor" x="7" y="12.600" width="3" height="3" rx="1" />
    <rect fill="currentColor" x="10.500" y="12.600" width="3" height="3" rx="1" opacity=".55" />
    <rect fill="currentColor" x="14" y="12.600" width="3" height="3" rx="1" opacity=".55" />
    <rect fill="currentColor" x="7" y="16.300" width="3" height="3" rx="1" opacity=".55" />
  </Icon>
);

/** A clipboard with a ticked list: my bookings. */
export const BookingsIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <rect fill="currentColor" opacity=".28" x="4.500" y="4" width="15" height="17.500" rx="3" />
    <path fill="currentColor" d="M8.500 3.700A1.700 1.700 0 0 1 10.200 2h3.600a1.700 1.700 0 0 1 1.700 1.700V5a1.500 1.500 0 0 1-1.500 1.500h-4A1.500 1.500 0 0 1 8.500 5Z" />
    <path fill="currentColor" d="M7.600 11.900a.900.900 0 0 1 1.270 0l.730.730 1.730-1.730a.900.900 0 0 1 1.270 1.270l-2.370 2.370a.900.900 0 0 1-1.270 0L7.600 13.170a.900.900 0 0 1 0-1.270Z" />
    <rect fill="currentColor" x="13.600" y="11.600" width="3.200" height="1.800" rx=".9" opacity=".55" />
    <rect fill="currentColor" x="7.400" y="16.400" width="9.400" height="1.800" rx=".9" opacity=".55" />
  </Icon>
);

/** A shield with a tick. */
export const AdminIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <path fill="currentColor" opacity=".28" d="M12 2.500 4.500 5.300v5.900c0 4.600 3 8.300 7.500 10.300 4.500-2 7.500-5.700 7.500-10.300V5.300Z" />
    <path fill="currentColor" d="M12 2.500v19c4.500-2 7.500-5.700 7.500-10.300V5.300Z" opacity=".45" />
    <path fill="currentColor" d="M8.300 11.700a1 1 0 0 1 1.410 0l1.590 1.590 3-3a1 1 0 0 1 1.410 1.410l-3.700 3.710a1 1 0 0 1-1.420 0L8.300 13.110a1 1 0 0 1 0-1.410Z" />
  </Icon>
);

/** A person. */
export const SignInIcon: TabIcon = ({ className }) => (
  <Icon className={className}>
    <path fill="currentColor" opacity=".28" d="M4.500 20.500a7.500 7.500 0 0 1 15 0 1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z" />
    <circle fill="currentColor" cx="12" cy="8" r="4.500" />
  </Icon>
);
