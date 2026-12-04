import { useCallback, useEffect, useRef, useState } from 'react';

export function useCardDrag({ onFlipSound } = {}) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 35 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseY: 0,
    baseX: 0,
    currentY: 0,
  });

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  // Smooth spring interpolation loop
  useEffect(() => {
    let rafId = null;

    const animate = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      currentRef.current.x += dx * 0.16;
      currentRef.current.y += dy * 0.16;

      if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
        setRotation({
          x: currentRef.current.x,
          y: currentRef.current.y,
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateGlare = useCallback((clientX, clientY, rect) => {
    if (!rect) return;
    const gx = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const gy = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setGlare({ x: Math.round(gx), y: Math.round(gy) });
  }, []);

  const onPointerDown = useCallback((e) => {
    // Allow interactive scrolling inside back-card scroll container
    if (e.target.closest('.card-back-scroll')) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseY: targetRef.current.y,
      baseX: targetRef.current.x,
      currentY: targetRef.current.y,
    };
  }, []);

  const onPointerMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      updateGlare(e.clientX, e.clientY, rect);

      if (!dragRef.current.active) return;

      const deltaX = e.clientX - dragRef.current.startX;
      const deltaY = e.clientY - dragRef.current.startY;

      const nextY = dragRef.current.baseY + deltaX * 0.65;
      const nextX = Math.max(-22, Math.min(22, dragRef.current.baseX - deltaY * 0.2));

      dragRef.current.currentY = nextY;
      targetRef.current = { x: nextX, y: nextY };
    },
    [updateGlare]
  );

  const finishDrag = useCallback(() => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);

    // Snap to nearest half-rotation (0 or 180 deg) so dragging past 90deg flips naturally
    const normalizedY = ((dragRef.current.currentY % 360) + 360) % 360;
    const shouldFlip = normalizedY > 90 && normalizedY < 270;
    const nearestFullTurn = Math.round(dragRef.current.currentY / 360) * 360;
    const snappedY = shouldFlip ? nearestFullTurn + 180 : nearestFullTurn;

    if (shouldFlip !== isFlipped) {
      onFlipSound?.();
      setIsFlipped(shouldFlip);
    }

    targetRef.current = { x: 0, y: snappedY };
  }, [isFlipped, onFlipSound]);

  const flipCard = useCallback(() => {
    onFlipSound?.();
    setIsFlipped((prev) => {
      const next = !prev;
      const currentTurns = Math.round(targetRef.current.y / 360) * 360;
      targetRef.current = { x: 0, y: next ? currentTurns + 180 : currentTurns };
      return next;
    });
  }, [onFlipSound]);

  const setFace = useCallback(
    (face) => {
      const wantBack = face === 'back';
      if (wantBack === isFlipped) return;
      flipCard();
    },
    [flipCard, isFlipped]
  );

  return {
    rotation,
    glare,
    isDragging,
    isFlipped,
    flipCard,
    setFace,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
    },
  };
}

