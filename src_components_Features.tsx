import { motion } from 'framer-motion';
import { CheckCircle2, Layout, Zap, Shield, BarChart3, Globe } from 'lucide-react';

const features = [
  {
    title: 'Lightning Fast',
    description: 'Experience near-instant responses with our optimized AI engine, designed for speed and efficiency.',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    title: 'Intuitive Design',
    description: 'A clean, minimal interface that gets out of your way, letting you focus on what actually matters.',
    icon: Layout,
    color: 'bg-blue-100 text-blue-600',
  },
  {
     traduire: 'Enterprise Security',
    title: 'Bank-Grade Security',
    description: 'Your data is encrypted and stored securely. We adhere to the highest industry standards for privacy.',
    icon: Shield,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Advanced Analytics',
    description: 'Gain deep insights into your productivity patterns with our comprehensive reporting dashboard.',
    icon: BarChart3,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Global Access',
    description: 'Seamlessly sync your data across all your devices, anywhere in the world, in real-time.',
    icon: Globe,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Easy Integration',
    description: 'Connect NovaAI with your favorite tools like Slack, Notion, and GitHub in just a few clicks.',
    icon: CheckCircle2,
    color: 'bg-pink-100 text-pink-600',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Everything you need to scale
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stop juggling multiple tools. NovaAI brings everything together into 
            one powerful platform to accelerate your creative process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all group"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
