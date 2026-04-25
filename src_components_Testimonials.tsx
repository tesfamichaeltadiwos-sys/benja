import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Product Designer at Meta',
    content: 'NovaAI has completely transformed how I approach my daily workflow. The AI features are intuitive and actually save me hours of work every week.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    name: 'David Chen',
    role: 'Software Engineer at Google',
    content: 'The level of integration and speed is unmatched. I can now automate the boring parts of my coding process and focus on actual architecture.',
    avatar: 'https://i.pravatar.cc/150?u=david',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Founder of Bloom Studio',
    content: 'As a small business owner, I need tools that are powerful yet easy to use. NovaAI is the perfect balance. Highly recommended for any creator!',
    avatar: 'https://i.pravatar.cc/150?u=elena',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Loved by creators worldwide
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. See what our community of thousands of users have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col"
            >
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-8 flex-grow">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
