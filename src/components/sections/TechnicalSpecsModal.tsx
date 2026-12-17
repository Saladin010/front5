import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MinusIcon, PlusIcon } from '@/components/icons/MoraeIcons';
import { TECHNICAL_SPECS } from '@/data/product';
import { useStore } from '@/context/StoreContext';
import { SPRING_CRISP } from '@/motion';

/**
 * Interactive Technical Specs Modal triggered from `BuyNowSection`.
 */
export function TechnicalSpecsModal() {
  const { isSpecsOpen, closeAllOverlays } = useStore();
  const [openSection, setOpenSection] = useState<string>('Design');

  return (
    <AnimatePresence>
      {isSpecsOpen && (
        <motion.div
          key="specs-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[12] bg-black/80 backdrop-blur-sm flex items-center justify-center p-[20px]"
          onClick={closeAllOverlays}
          role="dialog"
          aria-modal="true"
          aria-labelledby="specs-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={SPRING_CRISP}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] bg-canvas/95 border border-border-subtle rounded-md p-[20px] flex flex-col gap-[10px]"
          >
            <h2 id="specs-modal-title" className="type-h3 text-ink-primary text-center mb-[10px]">
              Specs
            </h2>

            {TECHNICAL_SPECS.map((group) => {
              const isOpen = openSection === group.id;
              return (
                <div
                  key={group.id}
                  className="rounded-sm border border-border-subtle overflow-hidden bg-surface-1/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? '' : group.id)}
                    aria-expanded={isOpen}
                    className="w-full px-[16px] py-[14px] flex items-center justify-between text-left text-ink-primary hover:bg-surface-1/60 transition-colors"
                  >
                    <span className="type-h5 text-ink-primary">{group.title}</span>
                    {isOpen ? (
                      <MinusIcon className="w-[14px] h-[14px] text-ink-primary" />
                    ) : (
                      <PlusIcon className="w-[14px] h-[14px] text-ink-primary" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-[16px] pb-[16px] pt-[8px] border-t border-border-subtle flex flex-col gap-[12px]">
                          {group.groups.map((sub) => (
                            <div key={sub.heading} className="flex flex-col gap-[6px]">
                              <span className="type-body-sm text-ink-subtle">{sub.heading}</span>
                              {sub.rows.map((row) => (
                                <div
                                  key={row.label}
                                  className="grid grid-cols-[90px_1fr] gap-[12px] items-baseline"
                                >
                                  <span className="type-body-sm text-ink-primary">{row.label}</span>
                                  <span className="type-micro text-ink-secondary">{row.value}</span>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <button
              type="button"
              onClick={closeAllOverlays}
              className="mt-[10px] mx-auto type-body-sm text-ink-secondary underline underline-offset-4 hover:text-ink-primary transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
