import Card from './Card';
import { Package, Tag, Box } from 'lucide-react'; // Using allowed icons

/**
 * ServiceCard component to display details about a specific service.
 * @param {object} props - Component props.
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 * @param {string} props.icon - The name of the Lucide icon to display (e.g., 'Package', 'Tag').
 */
function ServiceCard({ title, description, icon }) {
  const IconComponent = {
    Package: Package,
    Tag: Tag,
    Box: Box,
  }[icon];

  return (
    <Card animated={true} className="text-center">
      <div className="mb-4">
        {IconComponent && <IconComponent size={48} className="text-primary mx-auto" />}
      </div>
      <h3 className="text-xl font-semibold text-textDark mb-2">{title}</h3>
      <p className="text-textLight">{description}</p>
    </Card>
  );
}

export default ServiceCard;