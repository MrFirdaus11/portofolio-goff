'use client';

import { useState, useMemo } from 'react';

const INITIAL_COUNT = 3;

export default function ShowMore({
  children,
}: {
  children: React.ReactNode[];
}) {
  const [showAll, setShowAll] = useState(false);
  const visible = useMemo(
    () => (showAll ? children : children.slice(0, INITIAL_COUNT)),
    [children, showAll]
  );

  return (
    <>
      {visible}
      {!showAll && children.length > INITIAL_COUNT && (
        <div style={{ textAlign: 'center' }}>
          <button
            className="email-link more-button"
            onClick={() => setShowAll(true)}
          >
            Show More ({children.length - INITIAL_COUNT} more)
          </button>
        </div>
      )}
    </>
  );
}
