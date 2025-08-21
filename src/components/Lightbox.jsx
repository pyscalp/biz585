import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Lightbox component for displaying a full-size image in a modal.
 * @param {object} props - Component props.
 * @param {string | null} props.imageSrc - The source URL of the image to display, or null if closed.
 * @param {string} props.imageAlt - The alt text for the image.
 * @param {Function} props.onClose - Function to call when the lightbox should close.
 */
function Lightbox({ imageSrc, imageAlt, onClose }) {
  if (!imageSrc) return null;

  return (
    <AnimatePresence>
      {imageSrc && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[100] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative bg-white p-4 rounded-lg max-w-3xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
          >
            <button
              onClick={onClose}
              className="absolute top-2 right-2 text-gray-700 hover:text-red-500 transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <img
              src={imageSrc}
              alt={imageAlt}
              className="max-w-full max-h-[80vh] object-contain rounded-md"
            />
            <p className="text-center text-textDark mt-2">{imageAlt}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Lightbox;