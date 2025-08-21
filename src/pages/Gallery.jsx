import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import GalleryItem from '../components/GalleryItem';
import Lightbox from '../components/Lightbox';
import { galleryImages } from '../utils/imagePlaceholders'; // Reusing for data

/**
 * Gallery page component.
 * Displays a grid of images with fade-in animations and a lightbox feature.
 */
function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="bg-bgLight py-16 px-4">
      <div className="container mx-auto">
        <SectionHeading
          title="Galeri Kami"
          subtitle="Lihat Koleksi Seragam & Atribut Pramuka"
        />

        {/* Category Filter (Basic Placeholder) */}
        <div className="flex justify-center space-x-4 mb-12">
          <button className="px-6 py-2 rounded-full bg-primary text-white hover:bg-green-900 transition-colors duration-300">
            Semua
          </button>
          <button className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300">
            Seragam
          </button>
          <button className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300">
            Atribut
          </button>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <GalleryItem
              key={index}
              src={image.src}
              alt={image.alt}
              onClick={() => openLightbox(image)}
            />
          ))}
        </div>
      </div>

      <Lightbox
        imageSrc={selectedImage ? selectedImage.src : null}
        imageAlt={selectedImage ? selectedImage.alt : ''}
        onClose={closeLightbox}
      />
    </div>
  );
}

export default Gallery;