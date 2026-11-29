import React from 'react';

const VisualIcon = ({ name = 'dashboard', className = '' }) => {
  const baseClass = `pointer-events-none block shrink-0 ${className}`;

  if (name === 'check') {
    return (
      <svg className={className || 'h-4 w-4'} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    );
  }

  if (name === 'clock') {
    return (
      <svg className={className || 'h-4 w-4'} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }

  if (name === 'x') {
    return (
      <svg className={className || 'h-4 w-4'} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    );
  }

  if (name === 'calendar') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Kotak utama kalender dengan sudut membulat */}
        <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
        {/* Dua pin pengait atas yang ujungnya membulat */}
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        {/* Garis pembatas horizontal penuh dari kiri ke kanan */}
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    </span>
  );
}

  if (name === 'history') {
    return (
      <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Panah sudut siku di kiri atas */}
        <path d="M3 4v5h5" />
        {/* Lengkungan lingkaran terputus dari kiri atas memutar ke kiri tengah */}
        <path d="M3.05 13A9 9 0 1 0 6 5.3L3 9" />
        {/* Jarum jam (tegak ke atas & serong ke kanan bawah) */}
        <path d="M12 7v5l3 2" />
      </svg>
    </span>
  );
  }

  if (name === 'report') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Batang kiri (pendek) */}
        <line x1="6" y1="20" x2="6" y2="14" />
        {/* Batang tengah (sedang) */}
        <line x1="12" y1="20" x2="12" y2="10" />
        {/* Batang kanan (tinggi) */}
        <line x1="18" y1="20" x2="18" y2="4" />
      </svg>
    </span>
  );
}

  if (name === 'users') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Bahu/badan orang pertama (kiri) dengan ujung melengkung ke bawah */}
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        {/* Kepala orang pertama (kiri) */}
        <circle cx="9" cy="7" r="4" />
        {/* Bahu/badan orang kedua di belakang (kanan) */}
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        {/* Lengkungan kepala orang kedua di belakang (kanan) */}
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    </span>
  );
}

  if (name === 'class') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Kotak luar dengan sudut membulat */}
        <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
        {/* Garis pembatas horizontal bagian atas */}
        <line x1="3" y1="9" x2="21" y2="9" />
        {/* Garis pembatas vertikal dari garis horizontal hingga ke bawah */}
        <line x1="9" y1="9" x2="9" y2="21" />
      </svg>
    </span>
  );
}

  if (name === 'book') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Kotak luar dengan sudut membulat */}
        <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
        {/* Garis pembatas vertikal tepat di tengah */}
        <line x1="12" y1="3" x2="12" y2="21" />
      </svg>
    </span>
  );
}

  if (name === 'task') {
    return (
      <span className={`${baseClass} relative h-4 w-4 rounded-sm border-2 border-current`} aria-hidden="true">
        <span className="absolute left-1 top-1.5 h-1.5 w-2.5 rotate-[-45deg] border-b-2 border-l-2 border-current" />
      </span>
    );
  }

  if (name === 'info') {
    return (
      <span className={`${baseClass} relative h-4 w-4 rounded-full border-2 border-current`} aria-hidden="true">
        <span className="absolute left-1/2 top-1 h-0.5 w-0.5 -translate-x-1/2 rounded-full bg-current" />
        <span className="absolute bottom-1 left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-current" />
      </span>
    );
  }

  if (name === 'upload') {
    return (
      <span className={`${baseClass} relative h-4 w-4`} aria-hidden="true">
        <span className="absolute bottom-0.5 left-1 h-1 w-2.5 rounded-sm border-2 border-current border-t-0" />
        <span className="absolute left-1.5 top-0.5 h-2.5 w-1 rotate-45 border-l-2 border-t-2 border-current" />
      </span>
    );
  }

  if (name === 'play') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Segitiga play outline dengan sudut membulat */}
        <polygon points="6 3 20 12 6 21 6 3" />
      </svg>
    </span>
  );
}

  if (name === 'question') {
    return (
      <span className={`${baseClass} relative h-4 w-4 rounded-full border-2 border-current`} aria-hidden="true">
        <span className="absolute bottom-1 left-1/2 h-0.5 w-0.5 -translate-x-1/2 rounded-full bg-current" />
        <span className="absolute left-1/2 top-1 h-1.5 w-1 -translate-x-1/2 rounded-t-full border-t-2 border-current" />
      </span>
    );
  }

  if (name === 'message') {
    return (
      <span className={`${baseClass} relative h-4 w-4 rounded-[3px] border-2 border-current`} aria-hidden="true">
        <span className="absolute -bottom-1 left-1 h-1.5 w-1.5 rotate-[-35deg] border-b-2 border-l-2 border-current bg-inherit" />
        <span className="absolute left-1 top-1 h-0.5 w-2 rounded-full bg-current" />
        <span className="absolute left-1 top-2 h-0.5 w-1.5 rounded-full bg-current" />
      </span>
    );
  }

  if (name === 'logout') {
  return (
    <span className={`${baseClass} inline-flex h-4 w-4 items-center justify-center`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
        {/* Bingkai pintu terbuka di sisi kiri */}
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        {/* Kepala panah di sebelah kanan */}
        <polyline points="16 17 21 12 16 7" />
        {/* Batang garis panah horizontal di tengah */}
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    </span>
  );
}

  return (
    <span className={`${baseClass} grid h-4 w-4 grid-cols-2 gap-0.5`} aria-hidden="true">
      <span className="rounded-[2px] bg-current" />
      <span className="rounded-[2px] bg-current" />
      <span className="rounded-[2px] bg-current" />
      <span className="rounded-[2px] bg-current" />
    </span>
  );
};

export default VisualIcon;
