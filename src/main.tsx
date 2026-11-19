import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { router } from './router.tsx';
import './index.css';

// LazyMotion with domAnimation ships only the animation features the site uses (smaller bundle).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
);
