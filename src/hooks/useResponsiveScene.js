import { useEffect, useState } from 'react';

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useResponsiveScene() {
  const [state, setState] = useState(() => {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      isMobile: width <= 640,
      isTablet: width > 640 && width <= 1024,
      reducedMotion,
      supportsWebGL: detectWebGL(),
      particleCount: width <= 640 ? 180 : width <= 1024 ? 420 : 850,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const width = window.innerWidth;
      const reducedMotion = motionQuery.matches;
      setState((prev) => ({
        ...prev,
        isMobile: width <= 640,
        isTablet: width > 640 && width <= 1024,
        reducedMotion,
        particleCount: width <= 640 ? 180 : width <= 1024 ? 420 : 850,
      }));
    };

    window.addEventListener('resize', update);
    motionQuery.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}

