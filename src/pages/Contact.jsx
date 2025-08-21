import { useForm } from 'react-hook-form';
import SectionHeading from '../components/SectionHeading';
import FormField from '../components/FormField';
import Button from '../components/Button';
import Card from '../components/Card';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * Contact page component.
 * Features a contact form, map placeholder, and contact information.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after submission
  };

  return (
    <div className="bg-bgLight py-16 px-4">
      <div className="container mx-auto">
        <SectionHeading
          title="Hubungi Kami"
          subtitle="Kami Siap Membantu Anda"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card animated={true} className="p-8">
            <h3 className="text-2xl font-semibold text-textDark mb-6">Kirim Pesan kepada Kami</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                name="name"
                register={register}
                errors={errors}
                placeholder="Masukkan nama lengkap Anda"
                rules={{ required: 'Nama lengkap wajib diisi' }}
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                placeholder="Masukkan alamat email Anda"
                rules={{
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Alamat email tidak valid',
                  },
                }}
              />
              <FormField
                label="Subjek"
                name="subject"
                register={register}
                errors={errors}
                placeholder="Subjek pesan Anda"
                rules={{ required: 'Subjek wajib diisi' }}
              />
              <FormField
                label="Pesan Anda"
                name="message"
                textarea={true}
                register={register}
                errors={errors}
                placeholder="Tulis pesan Anda di sini..."
                rules={{ required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } }}
              />
              <Button type="submit" variant="primary" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </Card>

          {/* Contact Info & Map */}
          <div className="flex flex-col space-y-8">
            <Card animated={true} className="p-8">
              <h3 className="text-2xl font-semibold text-textDark mb-6">Informasi Kontak</h3>
              <ul className="space-y-4 text-textLight">
                <li className="flex items-start space-x-3">
                  <Mail size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-textDark">Email</p>
                    <p>info@bajupramuka.com</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Phone size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-textDark">Telepon</p>
                    <p>+62 812 3456 7890</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-textDark">Alamat</p>
                    <p>Jl. Pramuka No. 123, Kebayoran Baru, Jakarta Selatan, 12120</p>
                  </div>
                </li>
              </ul>
            </Card>

            <Card animated={true} className="p-0 overflow-hidden">
              <h3 className="text-2xl font-semibold text-textDark p-6 pb-0">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-center">
                {/* Placeholder for map */}
                <a
                  href="https://www.google.com/maps/search/pramuka+jakarta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Lihat di Google Maps (Placeholder)
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;