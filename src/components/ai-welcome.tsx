'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getWelcomeMessage } from '@/app/actions';

const DEFAULT_GREETING =
  'Building resilient full-stack systems and AI-powered web products.';

export function AIWelcome() {
  const [message, setMessage] = useState(DEFAULT_GREETING);

  useEffect(() => {
    let mounted = true;
    const fetchMessage = async () => {
      try {
        const referrer = document.referrer;
        const result = await getWelcomeMessage(referrer);
        if (mounted && result?.message) {
          setMessage(result.message);
        }
      } catch {
        // Keep default greeting seamlessly
      }
    };

    fetchMessage();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <motion.p
      key={message}
      initial={{ opacity: 0.4, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="text-slate-200 leading-relaxed"
    >
      {message}
    </motion.p>
  );
}
