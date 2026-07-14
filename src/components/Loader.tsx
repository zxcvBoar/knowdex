import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-2xl font-medium text-ink"
            >
              <span className="text-accent-blue">&lt;</span>KD
              <span className="text-accent-purple"> /&gt;</span>
            </motion.div>
            <div className="h-[2px] w-32 overflow-hidden rounded-full bg-surface-elevated">
              <motion.div
                className="h-full w-1/2 rounded-full bg-accent-gradient"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
