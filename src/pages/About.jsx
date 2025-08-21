import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { teamMembers } from '../utils/imagePlaceholders'; // Reusing for data
import { Users, Heart, Globe } from 'lucide-react'; // Allowed icons

/**
 * About page component.
 * Displays company story, mission, values, and team members.
 */
function About() {
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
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
    <div className="bg-bgLight py-16 px-4">
      <div className="container mx-auto">
        <SectionHeading
          title="Tentang Kami"
          subtitle="Mengenal Lebih Dekat Baju Pramuka"
        />

        {/* Company Story */}
        <section className="mb-16">
          <Card animated={true} className="p-8">
            <h3 className="text-2xl font-semibold text-textDark mb-4">Kisah Kami</h3>
            <p className="text-textLight leading-relaxed mb-4">
              Didirikan pada tahun 2005, Baju Pramuka berawal dari sebuah visi sederhana: menyediakan seragam pramuka berkualitas tinggi yang mendukung setiap anggota pramuka dalam petualangan mereka. Kami percaya bahwa seragam yang nyaman dan tahan lama adalah kunci untuk pengalaman kepramukaan yang optimal.
            </p>
            <p className="text-textLight leading-relaxed">
              Dengan dedikasi pada kualitas dan kepuasan pelanggan, kami telah tumbuh menjadi penyedia seragam pramuka terkemuka, melayani ribuan gugus depan dan individu di seluruh Indonesia. Setiap produk kami dibuat dengan cermat, menggunakan bahan terbaik, dan melalui proses kontrol kualitas yang ketat.
            </p>
          </Card>
        </section>

        {/* Mission & Values */}
        <section className="mb-16">
          <SectionHeading
            title="Misi & Nilai Kami"
            subtitle="Pilar yang Membentuk Kami"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card animated={true} className="p-6">
              <div className="flex items-center mb-4">
                <Users size={36} className="text-primary mr-4" />
                <h4 className="text-xl font-semibold text-textDark">Misi Kami</h4>
              </div>
              <p className="text-textLight">
                Menjadi mitra terpercaya bagi gerakan pramuka dengan menyediakan seragam dan atribut berkualitas tinggi yang mendukung pembentukan karakter, disiplin, dan semangat kebersamaan.
              </p>
            </Card>
            <Card animated={true} className="p-6">
              <div className="flex items-center mb-4">
                <Heart size={36} className="text-primary mr-4" />
                <h4 className="text-xl font-semibold text-textDark">Nilai Kami</h4>
              </div>
              <ul className="list-disc list-inside text-textLight space-y-1">
                <li>Kualitas Tanpa Kompromi</li>
                <li>Integritas & Kepercayaan</li>
                <li>Pelayanan Prima</li>
                <li>Inovasi Berkelanjutan</li>
                <li>Kepedulian Lingkungan</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Our Team */}
        <section>
          <SectionHeading
            title="Tim Kami"
            subtitle="Wajah di Balik Kualitas"
            className="mb-8"
          />
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {teamMembers.map((member, index) => (
              <Card key={index} animated={true} className="text-center p-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-secondary"
                  loading="lazy"
                />
                <h4 className="text-xl font-semibold text-textDark">{member.name}</h4>
                <p className="text-primary text-sm">{member.title}</p>
              </Card>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
}

export default About;