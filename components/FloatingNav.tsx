import React, { useEffect, useRef, useState } from 'react';

interface FloatingNavProps {
  onSelect: (view: 'ipa' | 'tense' | 'pos' | 'quiz') => void;
}

interface Position {
  x: number;
  y: number;
}

const STORAGE_KEY = 'me-mates-floating-nav-pos';
const BUTTON_SIZE = 56; // h-14 w-14
const MARGIN = 16;
const DRAG_THRESHOLD = 6;

function getBottomClearance(): number {
  if (typeof window === 'undefined') return 92;
  const isLandscape = window.matchMedia('(orientation: landscape)').matches;
  if (isLandscape) return MARGIN;
  return window.innerWidth < 1024 ? 92 : MARGIN;
}

function getDefaultPosition(): Position {
  return {
    x: MARGIN,
    y: Math.max(MARGIN, getBottomClearance()),
  };
}

function clampPosition(pos: Position): Position {
  if (typeof window === 'undefined') return pos;
  const bottomClearance = getBottomClearance();
  const maxX = Math.max(MARGIN, window.innerWidth - BUTTON_SIZE - MARGIN);
  const minY = bottomClearance;
  const maxY = Math.max(minY, window.innerHeight - BUTTON_SIZE - MARGIN);

  return {
    x: Math.min(Math.max(pos.x, MARGIN), maxX),
    y: Math.min(Math.max(pos.y, minY), maxY),
  };
}

function loadSavedPosition(): Position {
  if (typeof window === 'undefined') return getDefaultPosition();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPosition();
    const parsed = JSON.parse(raw) as Partial<Position>;
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
      return clampPosition({ x: parsed.x, y: parsed.y });
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultPosition();
}

export function FloatingNav({ onSelect }: FloatingNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pos, setPos] = useState<Position>(() => loadSavedPosition());
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  const menuItems = [
    { id: 'ipa' as const, label: 'IPA' },
    { id: 'tense' as const, label: 'Tense' },
    { id: 'pos' as const, label: 'POS' },
    { id: 'quiz' as const, label: 'Quiz' },
  ];

  // กันปุ่มหลุดจอหรือทับ BottomNav เมื่อหมุนหน้าจอหรือเปลี่ยนขนาด viewport
  useEffect(() => {
    const handleResize = () => {
      setPos((prev) => clampPosition(prev));
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // ปิดเมนูย่อยเมื่อแตะ/คลิกด้านนอก
  useEffect(() => {
    if (!isOpen) return;
    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, [isOpen]);

  const persistPosition = (next: Position) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (state.pointerId !== e.pointerId) return;

    const dx = state.startX - e.clientX;
    const dy = state.startY - e.clientY;

    if (!state.moved && Math.hypot(dx, dy) >= DRAG_THRESHOLD) {
      state.moved = true;
      setIsDragging(true);
      setIsOpen(false);
    }

    if (state.moved) {
      const next = clampPosition({
        x: state.originX + dx,
        y: state.originY + dy,
      });
      setPos(next);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (state.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasMoved = state.moved;
    dragStateRef.current.pointerId = null;
    dragStateRef.current.moved = false;
    setIsDragging(false);

    if (wasMoved) {
      persistPosition(pos);
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  const openMenuAbove =
    typeof window !== 'undefined' ? pos.y < window.innerHeight * 0.65 : true;

  return (
    <div
      ref={containerRef}
      style={{
        right: `${pos.x}px`,
        bottom: `${pos.y}px`,
      }}
      className={`fixed z-50 flex items-end gap-3 ${
        openMenuAbove ? 'flex-col-reverse' : 'flex-col'
      }`}
    >
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`flex h-14 w-14 touch-none select-none items-center justify-center rounded-full bg-[#2D3142] text-white shadow-lg transition-transform ${
          isDragging ? 'scale-105 cursor-grabbing' : 'active:scale-95 cursor-grab'
        }`}
        aria-label="Toggle menu"
        title="ลากเพื่อย้าย หรือแตะเพื่อเปิดเมนู"
      >
        {isOpen ? (
          <span className="text-xl">✕</span>
        ) : (
          <span className="text-xl">✦</span>
        )}
      </button>

      {isOpen && (
        <div className="flex flex-col gap-2 rounded-2xl bg-white/95 p-2 shadow-xl ring-1 ring-black/5 backdrop-blur-md">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(item.id);
                setIsOpen(false);
              }}
              className="flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-[#2D3142] hover:bg-gray-100 active:scale-95"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
