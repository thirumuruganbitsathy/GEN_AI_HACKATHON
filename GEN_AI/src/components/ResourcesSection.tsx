import React from 'react';
import { Phone, Globe, Book, Heart, Clock, MapPin } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  link?: string;
  phone?: string;
  type: 'helpline' | 'article' | 'practice' | 'organization';
  availability?: string;
  language?: string;
}

const resources: Resource[] = [
  // Helplines
  {
    id: '1',
    title: 'AASRA Helpline',
    description: 'Suicide prevention helpline available 24/7',
    phone: '+91 9152987821',
    type: 'helpline',
    availability: '24/7',
    language: 'English & Local Languages'
  },
  {
    id: '2',
    title: 'Vandrevala Foundation',
    description: 'Mental health support and crisis intervention',
    phone: '+91 8376804102',
    type: 'helpline',
    availability: '24/7',
    language: 'Multiple Languages'
  },
  {
    id: '3',
    title: 'Fortis Stress Helpline',
    description: 'Professional counseling and stress management',
    phone: '+91 8376804102',
    type: 'helpline',
    availability: '24/7',
    language: 'English & Local Languages'
  },
  {
    id: '4',
    title: 'iCALL Psychosocial Helpline',
    description: 'TISS-run helpline for emotional support',
    phone: '+91 9152987821',
    type: 'helpline',
    availability: 'Mon-Sat, 8 AM-10 PM',
    language: 'Multiple Languages'
  },
  
  // Articles & Resources
  {
    id: '5',
    title: 'Mental Health First Aid for Youth',
    description: 'Learn how to support yourself and others in crisis',
    link: 'https://www.who.int/news-room/fact-sheets/detail/mental-disorders',
    type: 'article',
    language: 'English'
  },
  {
    id: '6',
    title: 'Understanding Anxiety',
    description: 'Comprehensive guide to managing anxiety',
    link: 'https://www.mayoclinic.org/diseases-conditions/anxiety/symptoms-causes/syc-20350961',
    type: 'article',
    language: 'English'
  },
  {
    id: '7',
    title: 'Academic Stress Management',
    description: 'Healthy ways to cope with study pressure',
    link: 'https://www.helpguide.org/articles/stress/stress-management.htm',
    type: 'article',
    language: 'English'
  },
  {
    id: '13',
    title: 'Mental Health Awareness',
    description: 'Understanding mental health in Indian context',
    link: 'https://www.who.int/news-room/fact-sheets/detail/mental-disorders',
    type: 'article',
    language: 'English'
  },
  
  // Mindfulness Practices
  {
    id: '8',
    title: 'Breathing Techniques for Calm',
    description: 'Simple breathing exercises for anxiety relief',
    link: 'https://www.artofliving.org/in-en/breathing-techniques',
    type: 'practice',
    language: 'English'
  },
  {
    id: '9',
    title: 'Meditation for Beginners',
    description: 'Simple meditation practices for daily life',
    link: 'https://www.headspace.com/meditation/meditation-for-beginners',
    type: 'practice',
    language: 'English'
  },
  {
    id: '10',
    title: 'Yoga for Mental Health',
    description: 'Gentle yoga poses for emotional wellbeing',
    link: 'https://www.healthline.com/health/mental-health/yoga-for-mental-health',
    type: 'practice',
    language: 'English'
  },
  {
    id: '14',
    title: 'Mindfulness Exercises',
    description: 'Daily mindfulness practices for stress relief',
    link: 'https://www.mindful.org/mindfulness-how-to-do-it/',
    type: 'practice',
    language: 'English'
  },
  
  // Organizations
  {
    id: '11',
    title: 'NIMHANS',
    description: 'National Institute of Mental Health and Neuro Sciences',
    link: 'https://www.nimhans.ac.in',
    type: 'organization',
    language: 'English'
  },
  {
    id: '12',
    title: 'The Live Love Laugh Foundation',
    description: 'Mental health awareness and support',
    link: 'https://www.thelivelovelaughfoundation.org',
    type: 'organization',
    language: 'English'
  },
  {
    id: '15',
    title: 'Manas Foundation',
    description: 'Mental health advocacy and support',
    link: 'https://manasfoundation.in',
    type: 'organization',
    language: 'English'
  },
  {
    id: '16',
    title: 'Mental Health Foundation',
    description: 'Mental health awareness and resources',
    link: 'https://www.mentalhealth.org.uk',
    type: 'organization',
    language: 'English'
  },
  {
    id: '17',
    title: 'Anxiety and Depression Relief',
    description: 'Evidence-based techniques for anxiety relief',
    link: 'https://adaa.org/understanding-anxiety',
    type: 'article',
    language: 'English'
  },
  {
    id: '18',
    title: 'Student Mental Health Guide',
    description: 'Mental health resources specifically for students',
    link: 'https://www.nami.org/Your-Journey/Kids-Teens-and-Young-Adults/Teens',
    type: 'article',
    language: 'English'
  }
];

export function ResourcesSection() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'helpline':
        return <Phone className="w-5 h-5" />;
      case 'article':
        return <Book className="w-5 h-5" />;
      case 'practice':
        return <Heart className="w-5 h-5" />;
      case 'organization':
        return <Globe className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'helpline':
        return 'bg-red-100 text-red-700';
      case 'article':
        return 'bg-blue-100 text-blue-700';
      case 'practice':
        return 'bg-green-100 text-green-700';
      case 'organization':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const groupedResources = {
    helpline: resources.filter(r => r.type === 'helpline'),
    article: resources.filter(r => r.type === 'article'),
    practice: resources.filter(r => r.type === 'practice'),
    organization: resources.filter(r => r.type === 'organization')
  };

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-4xl lg:text-5xl mb-6 text-gradient-primary">Mental Health Resources</h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Curated resources specifically for Indian youth, including helplines, articles, and mindfulness practices.
        </p>
      </div>

      {/* Emergency Helplines */}
      <section className="card-mental-health p-8">
        <h3 className="text-3xl mb-8 text-gray-800 flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-xl">
            <Phone className="w-8 h-8 text-red-600" />
          </div>
          Emergency Helplines
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {groupedResources.helpline.map((resource) => (
            <div key={resource.id} className="resource-card border-red-100">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg text-gray-800">{resource.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(resource.type)}`}>
                  Emergency
                </span>
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="space-y-2">
                {resource.phone && (
                  <a
                    href={`tel:${resource.phone}`}
                    className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
                  >
                    <Phone className="w-4 h-4" />
                    {resource.phone}
                  </a>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  {resource.availability && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {resource.availability}
                    </div>
                  )}
                  {resource.language && (
                    <div className="flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      {resource.language}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Self-Help Articles */}
      <section className="card-mental-health p-8">
        <h3 className="text-3xl mb-8 text-gray-800 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-xl">
            <Book className="w-8 h-8 text-blue-600" />
          </div>
          Self-Help Articles
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groupedResources.article.map((resource) => (
            <div key={resource.id} className="resource-card border-blue-100">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg text-gray-800">{resource.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(resource.type)}`}>
                  Article
                </span>
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              {resource.link && (
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 hover:underline"
                  title={`Open ${resource.title} in new tab`}
                >
                  <Globe className="w-4 h-4" />
                  Read Article
                  <span className="text-xs opacity-60">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Mindfulness Practices */}
      <section className="card-mental-health p-8">
        <h3 className="text-3xl mb-8 text-gray-800 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-xl">
            <Heart className="w-8 h-8 text-green-600" />
          </div>
          Mindfulness & Wellness
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groupedResources.practice.map((resource) => (
            <div key={resource.id} className="resource-card border-green-100">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg text-gray-800">{resource.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(resource.type)}`}>
                  Practice
                </span>
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              {resource.link && (
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors duration-200 hover:underline"
                  title={`Open ${resource.title} in new tab`}
                >
                  <Heart className="w-4 h-4" />
                  Learn Practice
                  <span className="text-xs opacity-60">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Organizations */}
      <section className="card-mental-health p-8">
        <h3 className="text-3xl mb-8 text-gray-800 flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-xl">
            <Globe className="w-8 h-8 text-purple-600" />
          </div>
          Mental Health Organizations
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {groupedResources.organization.map((resource) => (
            <div key={resource.id} className="resource-card border-purple-100">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg text-gray-800">{resource.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(resource.type)}`}>
                  Organization
                </span>
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              {resource.link && (
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200 hover:underline"
                  title={`Open ${resource.title} in new tab`}
                >
                  <Globe className="w-4 h-4" />
                  Visit Website
                  <span className="text-xs opacity-60">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="glass-effect-strong rounded-2xl p-8 text-center border border-yellow-200/50">
        <h4 className="text-2xl mb-4 text-yellow-800">⚠️ Important Note</h4>
        <p className="text-lg text-yellow-700 leading-relaxed">
          These resources are for informational purposes and peer support. If you're experiencing a mental health emergency or having thoughts of self-harm, please contact emergency services or call one of the helplines above immediately.
        </p>
      </div>
    </div>
  );
}