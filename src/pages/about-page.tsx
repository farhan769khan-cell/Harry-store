import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-4">About Harry Store</h1>
          <p className="text-xl text-muted-foreground">
            Quality clothing for every season, designed with style and comfort in mind.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground">
              Harry Store was founded in 2023 with a simple mission: to create timeless, high-quality clothing that adapts to the changing seasons while maintaining style and comfort.
            </p>
            <p className="text-muted-foreground">
              What started as a small boutique has grown into a beloved brand known for its attention to detail, sustainable practices, and commitment to customer satisfaction.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.pexels.com/photos/5531004/pexels-photo-5531004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Harry Store Team"
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>
        
        <motion.div 
          className="text-center py-12 bg-muted/30 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8 px-6">
            <div className="space-y-2">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="m7 10 3 3 7-7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Quality First</h3>
              <p className="text-muted-foreground">
                We source the finest materials and work with skilled artisans to create clothing that lasts.
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M7 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  <path d="M10 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  <circle cx="14" cy="14" r="3" />
                  <circle cx="18" cy="14" r="3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Sustainable Practices</h3>
              <p className="text-muted-foreground">
                We're committed to minimizing our environmental impact through responsible manufacturing.
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M21 9V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
                  <path d="M3 16c0 2 2 3 5 3s5-1 5-3-2-3-5-3-5 1-5 3Z" />
                  <path d="M11 16c0 2 2 3 5 3s5-1 5-3-2-3-5-3-5 1-5 3Z" />
                  <path d="M7 9v7" />
                  <path d="M17 9v7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Fair Pricing</h3>
              <p className="text-muted-foreground">
                We believe premium quality doesn't have to come with an inflated price tag.
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="overflow-hidden rounded-lg md:order-2">
            <img
              src="https://images.pexels.com/photos/3768005/pexels-photo-3768005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Sustainable Fashion"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="space-y-4 md:order-1">
            <h2 className="text-3xl font-bold">Commitment to Sustainability</h2>
            <p className="text-muted-foreground">
              We believe fashion should never come at the expense of our planet. That's why we've implemented eco-friendly practices throughout our supply chain.
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 mr-2 text-green-500"
                >
                  <path d="m5 12 5 5 9-9" />
                </svg>
                <span>Organic and recycled materials</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 mr-2 text-green-500"
                >
                  <path d="m5 12 5 5 9-9" />
                </svg>
                <span>Reduced packaging waste</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 mr-2 text-green-500"
                >
                  <path d="m5 12 5 5 9-9" />
                </svg>
                <span>Ethical manufacturing partners</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 mr-2 text-green-500"
                >
                  <path d="m5 12 5 5 9-9" />
                </svg>
                <span>Carbon-neutral shipping options</span>
              </li>
            </ul>
          </div>
        </motion.div>
        
        <motion.div 
          className="py-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                name: 'Harry Johnson',
                role: 'Founder & CEO',
                image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600'
              },
              {
                name: 'Sarah Williams',
                role: 'Creative Director',
                image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600'
              },
              {
                name: 'Michael Chen',
                role: 'Head of Design',
                image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600'
              },
              {
                name: 'Emma Roberts',
                role: 'Sustainability Manager',
                image: 'https://images.pexels.com/photos/773371/pexels-photo-773371.jpeg?auto=compress&cs=tinysrgb&w=600'
              }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}