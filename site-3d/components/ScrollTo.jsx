'use client';
import { useEffect } from 'react';
export default function ScrollTo() {
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('scroll');
    if (!id) return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, []);
  return null;
}
