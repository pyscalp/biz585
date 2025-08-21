import Card from './Card';
import { Star } from 'lucide-react';

/**
 * TestimonialCard component to display a single customer testimonial.
 * @param {object} props - Component props.
 * @param {string} props.quote - The customer's testimonial quote.
 * @param {string} props.name - The name of the customer.
 * @param {string} [props.title] - The customer's title or affiliation.
 * @param {number} [props.rating=5] - The rating given by the customer (1-5).
 */
function TestimonialCard({ quote, name, title, rating = 5 }) {
  return (
    <Card animated={true} className="flex flex-col items-center text-center p-6">
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={20}
            fill={i < rating ? '#CA8A04' : 'none'}
            stroke={i < rating ? '#CA8A04' : '#E5E7EB'}
            className="mx-0.5"
          />
        ))}
      </div>
      <p className="text-textLight italic mb-4">"{quote}"</p>
      <p className="font-semibold text-textDark">{name}</p>
      {title && <p className="text-sm text-gray-500">{title}</p>}
    </Card>
  );
}

export default TestimonialCard;