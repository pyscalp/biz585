import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { servicesData, testimonials } from '../utils/imagePlaceholders'; // Reusing for data

/**
 * Home page component.
 * Features a hero section, services preview, testimonials, and a call to action.
 */
function Home() {
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <div className="bg-bgLight">
      {/* Hero Section */}
      <section className="hero-gradient text-white flex items-center justify-center min-h-screen px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
          >
            <span className="text-secondary">Baju Pramuka</span> Terbaik untuk Setiap Petualangan Anda
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Kami menyediakan seragam pramuka berkualitas tinggi, nyaman, dan tahan lama untuk semua tingkatan. Siap menemani setiap langkah kegiatan kepramukaan Anda.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button variant="primary" className="mr-4">
              <Link to="/services">Lihat Layanan Kami</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/contact">Hubungi Kami</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <SectionHeading
            title="Layanan Unggulan Kami"
            subtitle="Temukan Berbagai Pilihan Seragam & Atribut Pramuka"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {servicesData.slice(0, 3).map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Button variant="secondary">
              <Link to="/services">Lihat Semua Layanan</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto">
          <SectionHeading
            title="Apa Kata Pelanggan Kami?"
            subtitle="Testimoni dari Mereka yang Puas"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                name={testimonial.name}
                title={testimonial.title}
                rating={testimonial.rating}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-primary text-white py-16 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Siap Melengkapi Kebutuhan Pramuka Anda?
          </motion.h2>
          <motion.p
            className="text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Jangan ragu untuk menghubungi kami. Tim kami siap membantu Anda menemukan seragam dan atribut pramuka terbaik.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <Button variant="secondary">
              <Link to="/contact">Hubungi Kami Sekarang</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;