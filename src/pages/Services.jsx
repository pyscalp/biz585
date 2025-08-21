import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Card from '../components/Card';
import { servicesData } from '../utils/imagePlaceholders'; // Reusing for data
import { Check } from 'lucide-react';

/**
 * Services page component.
 * Displays detailed service cards, pricing information, and key features.
 */
function Services() {
  return (
    <div className="bg-bgLight py-16 px-4">
      <div className="container mx-auto">
        <SectionHeading
          title="Layanan Kami"
          subtitle="Pilihan Seragam & Atribut Pramuka Terlengkap"
        />

        {/* Service Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <SectionHeading
            title="Daftar Harga"
            subtitle="Transparan dan Terjangkau"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <Card key={index} animated={true} className="p-6 text-center">
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-4xl font-extrabold text-secondary mb-6">{service.price}</p>
                <ul className="text-textLight text-left space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check size={20} className="text-accent mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-900 transition-colors duration-300">
                  Pesan Sekarang
                </button>
              </Card>
            ))}
          </div>
        </section>

        {/* Custom Orders / Features Section */}
        <section>
          <SectionHeading
            title="Mengapa Memilih Kami?"
            subtitle="Keunggulan yang Kami Tawarkan"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card animated={true} className="p-6">
              <h3 className="text-xl font-semibold text-textDark mb-3">Kualitas Terjamin</h3>
              <p className="text-textLight">
                Kami hanya menggunakan bahan-bahan terbaik yang tahan lama dan nyaman dipakai, memastikan setiap seragam memenuhi standar kualitas tertinggi.
              </p>
            </Card>
            <Card animated={true} className="p-6">
              <h3 className="text-xl font-semibold text-textDark mb-3">Pilihan Lengkap</h3>
              <p className="text-textLight">
                Dari seragam siaga hingga pembina, serta berbagai atribut, kami memiliki semua yang Anda butuhkan untuk kegiatan pramuka.
              </p>
            </Card>
            <Card animated={true} className="p-6">
              <h3 className="text-xl font-semibold text-textDark mb-3">Pelayanan Prima</h3>
              <p className="text-textLight">
                Tim kami siap membantu Anda dengan ramah dan profesional, mulai dari pemilihan produk hingga proses pemesanan.
              </p>
            </Card>
            <Card animated={true} className="p-6">
              <h3 className="text-xl font-semibold text-textDark mb-3">Harga Kompetitif</h3>
              <p className="text-textLight">
                Dapatkan seragam pramuka berkualitas dengan harga yang bersaing, tanpa mengurangi kualitas produk.
              </p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Services;