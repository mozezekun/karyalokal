<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-600 via-primary-700 to-accent-800 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-black/10"></div>
      <div class="absolute top-20 left-10 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="animate-slide-up">
            <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              <span class="w-2 h-2 bg-success-400 rounded-full mr-2 animate-pulse"></span>
              Professional IT Solutions Since 2021
            </div>
            <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Empower Your Business with 
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-success-400">
                Smart Technology
              </span>
            </h1>
            <p class="text-xl text-primary-100 mb-8 leading-relaxed max-w-2xl">
              KaryaLokal delivers cutting-edge IT solutions, AI enablement, and advanced data technology services 
              to help Indonesian businesses thrive in the digital transformation era.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start Your Digital Journey
              </button>
              <button class="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105">
                Explore Our Solutions
              </button>
            </div>
          </div>
          <div class="relative">
            <div class="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl animate-float">
              <div class="grid grid-cols-2 gap-6">
                <div class="bg-white/20 rounded-xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                  <div class="text-4xl font-bold mb-2">150+</div>
                  <div class="text-primary-100 text-sm">Projects Delivered</div>
                </div>
                <div class="bg-white/20 rounded-xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                  <div class="text-4xl font-bold mb-2">98%</div>
                  <div class="text-primary-100 text-sm">Client Satisfaction</div>
                </div>
                <div class="bg-white/20 rounded-xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                  <div class="text-4xl font-bold mb-2">24/7</div>
                  <div class="text-primary-100 text-sm">Expert Support</div>
                </div>
                <div class="bg-white/20 rounded-xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                  <div class="text-4xl font-bold mb-2">5+</div>
                  <div class="text-primary-100 text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-24 bg-gradient-to-b from-white to-secondary-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Our Expertise
          </div>
          <h2 class="text-5xl font-bold text-secondary-900 mb-6">Comprehensive Technology Solutions</h2>
          <p class="text-xl text-secondary-600 max-w-4xl mx-auto">
            We provide end-to-end technology solutions designed to accelerate your business growth and digital transformation journey
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- IT Solutions -->
          <div class="group bg-white rounded-2xl p-8 hover:bg-primary-50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-secondary-100">
            <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-secondary-900 mb-4">IT Infrastructure</h3>
            <p class="text-secondary-600 leading-relaxed">Complete IT infrastructure solutions including cloud migration, system integration, and enterprise architecture design.</p>
            <div class="mt-6 pt-6 border-t border-secondary-100">
              <span class="text-primary-600 font-semibold text-sm">Learn More →</span>
            </div>
          </div>

          <!-- AI Enablement -->
          <div class="group bg-white rounded-2xl p-8 hover:bg-accent-50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-secondary-100">
            <div class="w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-secondary-900 mb-4">AI & Machine Learning</h3>
            <p class="text-secondary-600 leading-relaxed">Implement cutting-edge AI solutions, machine learning models, and intelligent automation to optimize your business processes.</p>
            <div class="mt-6 pt-6 border-t border-secondary-100">
              <span class="text-accent-600 font-semibold text-sm">Learn More →</span>
            </div>
          </div>

          <!-- Data Analytics -->
          <div class="group bg-white rounded-2xl p-8 hover:bg-success-50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-secondary-100">
            <div class="w-20 h-20 bg-gradient-to-br from-success-500 to-success-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-secondary-900 mb-4">Data Analytics</h3>
            <p class="text-secondary-600 leading-relaxed">Transform your data into actionable insights with advanced analytics, business intelligence, and real-time visualization dashboards.</p>
            <div class="mt-6 pt-6 border-t border-secondary-100">
              <span class="text-success-600 font-semibold text-sm">Learn More →</span>
            </div>
          </div>

          <!-- Tech Consulting -->
          <div class="group bg-white rounded-2xl p-8 hover:bg-orange-50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-secondary-100">
            <div class="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-secondary-900 mb-4">Strategic Consulting</h3>
            <p class="text-secondary-600 leading-relaxed">Expert technology guidance and strategic consulting to help you make informed decisions and accelerate digital growth.</p>
            <div class="mt-6 pt-6 border-t border-secondary-100">
              <span class="text-orange-600 font-semibold text-sm">Learn More →</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Stack Section -->
    <section class="py-24 bg-secondary-900 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-accent-900/20"></div>
      <div class="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
          <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
            Technology Stack
          </div>
          <h2 class="text-5xl font-bold mb-6">Powered by Modern Technologies</h2>
          <p class="text-xl text-secondary-300 max-w-3xl mx-auto">
            We leverage the latest and most reliable technologies to build scalable, secure, and high-performance solutions
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div v-for="tech in technologies" :key="tech.name" 
               class="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
            <div class="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-lg flex items-center justify-center">
              <span class="text-2xl">{{ tech.icon }}</span>
            </div>
            <h3 class="font-semibold text-white">{{ tech.name }}</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="py-24 bg-gradient-to-b from-secondary-50 to-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              Why Choose KaryaLokal
            </div>
            <h2 class="text-5xl font-bold text-secondary-900 mb-8">Your Trusted Technology Partner</h2>
            <div class="space-y-8">
              <div class="flex items-start space-x-6">
                <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-secondary-900 mb-3">Local Expertise, Global Standards</h3>
                  <p class="text-secondary-600 leading-relaxed">Deep understanding of Indonesian market dynamics combined with international best practices and cutting-edge technology standards.</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-6">
                <div class="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-secondary-900 mb-3">Cutting-Edge Innovation</h3>
                  <p class="text-secondary-600 leading-relaxed">Stay ahead of the competition with the latest AI, cloud technologies, and data analytics solutions that drive real business results.</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-6">
                <div class="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-6 h-6 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-secondary-900 mb-3">Comprehensive Support Ecosystem</h3>
                  <p class="text-secondary-600 leading-relaxed">From initial consultation to ongoing maintenance, our expert team provides full-spectrum support throughout your digital transformation journey.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="bg-gradient-to-br from-primary-500 to-accent-600 rounded-3xl p-10 text-white shadow-2xl">
              <h3 class="text-3xl font-bold mb-6">Ready to Transform Your Business?</h3>
              <p class="text-primary-100 mb-8 leading-relaxed">
                Let's discuss how we can leverage cutting-edge technology to accelerate your growth, optimize operations, and create lasting competitive advantages.
              </p>
              <div class="space-y-4">
                <button class="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-50 transition-all duration-300 w-full transform hover:scale-105 shadow-lg">
                  Schedule Free Consultation
                </button>
                <div class="flex items-center space-x-4 text-primary-100">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span>No commitment required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Client Showcase (if enabled) -->
    <section v-if="showClients" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Our Clients
          </div>
          <h2 class="text-5xl font-bold text-secondary-900 mb-6">Trusted by Industry Leaders</h2>
          <p class="text-xl text-secondary-600 max-w-3xl mx-auto">We're proud to partner with innovative businesses across Indonesia, helping them achieve digital excellence</p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center">
          <div v-for="client in clients" :key="client.id" 
               class="flex items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-110">
            <img :src="client.logo" :alt="client.name" class="max-h-16 w-auto" />
          </div>
        </div>
        
        <div class="mt-16 text-center">
          <p class="text-secondary-600 mb-8">Join our growing list of satisfied clients</p>
          <button class="bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors">
            Become Our Next Success Story
          </button>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="py-24 bg-gradient-to-b from-secondary-50 to-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Our Process
          </div>
          <h2 class="text-5xl font-bold text-secondary-900 mb-6">How We Deliver Excellence</h2>
          <p class="text-xl text-secondary-600 max-w-3xl mx-auto">
            Our proven methodology ensures successful project delivery and long-term business value
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div v-for="(step, index) in processSteps" :key="index" 
               class="text-center group">
            <div class="relative mb-8">
              <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span class="text-2xl font-bold text-white">{{ index + 1 }}</span>
              </div>
              <div v-if="index < processSteps.length - 1" 
                   class="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-transparent"></div>
            </div>
            <h3 class="text-xl font-bold text-secondary-900 mb-4">{{ step.title }}</h3>
            <p class="text-secondary-600">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership Team Section (if enabled) -->
    <section v-if="showTeam" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Leadership Team
          </div>
          <h2 class="text-5xl font-bold text-secondary-900 mb-6">Meet Our Leadership Team</h2>
          <p class="text-xl text-secondary-600 max-w-3xl mx-auto">Passionate leaders driving innovation and excellence in technology solutions</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="member in teamMembers" :key="member.id" class="text-center group">
            <div class="relative mb-6">
              <img
                :src="member.photo"
                :alt="member.name"
                class="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow"
              />
              <div class="absolute inset-0 w-32 h-32 rounded-full mx-auto bg-gradient-to-br from-primary-500/20 to-accent-500/20 group-hover:from-primary-500/30 group-hover:to-accent-500/30 transition-all"></div>
            </div>
            <h3 class="text-xl font-semibold text-secondary-900 mb-1">{{ member.name }}</h3>
            <p class="text-primary-600 font-medium mb-3">{{ member.position }}</p>
            <p class="text-secondary-600 text-sm mb-4">{{ member.bio }}</p>
            <div class="flex justify-center space-x-3">
              <a href="#" class="text-secondary-400 hover:text-primary-600 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" class="text-secondary-400 hover:text-primary-600 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-black/10"></div>
      <div class="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div class="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 class="text-5xl md:text-6xl font-bold mb-8">Start Your Digital Transformation Today</h2>
        <p class="text-2xl text-primary-100 mb-12 leading-relaxed">
          Join hundreds of businesses that have transformed their operations with KaryaLokal's innovative technology solutions.
        </p>
        <div class="flex flex-col sm:flex-row gap-6 justify-center">
          <button class="bg-white text-primary-600 px-10 py-5 rounded-xl text-lg font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105 shadow-xl">
            Get Free Consultation
          </button>
          <router-link to="/blog" class="border-2 border-white text-white px-10 py-5 rounded-xl text-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105 inline-block">
            Read Success Stories
          </router-link>
        </div>
        
        <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div class="text-3xl font-bold mb-2">Free</div>
            <div class="text-primary-100">Initial Consultation</div>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div class="text-3xl font-bold mb-2">24h</div>
            <div class="text-primary-100">Response Time</div>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div class="text-3xl font-bold mb-2">100%</div>
            <div class="text-primary-100">Satisfaction Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { settingsApi, teamApi, clientsApi } from '../services/api'
import { testApiConnection, testSettingsApi } from '../utils/apiTest'

const showClients = ref(false)
const showTeam = ref(false)

const teamMembers = ref([
  {
    id: 1,
    name: 'Andi Sutrisno',
    position: 'CEO & Founder',
    bio: 'Visionary leader with 10+ years in tech entrepreneurship. Former senior engineer at major tech companies.',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 2,
    name: 'Sari Dewi',
    position: 'CTO',
    bio: 'Technology expert specializing in AI and cloud architecture. PhD in Computer Science from ITB.',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 3,
    name: 'Budi Prakoso',
    position: 'Head of Product',
    bio: 'Product strategist with expertise in enterprise software. Former product manager at leading SaaS companies.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 4,
    name: 'Maya Indira',
    position: 'Head of AI Research',
    bio: 'AI researcher with publications in top-tier conferences. Specializes in machine learning and natural language processing.',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 5,
    name: 'Riko Saputra',
    position: 'Head of Engineering',
    bio: 'Full-stack engineer and team leader. Expert in building scalable systems and mentoring junior developers.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 6,
    name: 'Lisa Hartono',
    position: 'Head of Business Development',
    bio: 'Business strategist with deep understanding of Indonesian market. Builds partnerships that drive growth.',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  }
])

const clients = ref([
  { id: 1, name: 'TechCorp Indonesia', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=TechCorp' },
  { id: 2, name: 'DataFlow Solutions', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=DataFlow' },
  { id: 3, name: 'InnovateLab', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=InnovateLab' },
  { id: 4, name: 'CloudFirst Enterprise', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=CloudFirst' },
  { id: 5, name: 'AITech Systems', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=AITech' },
  { id: 6, name: 'SmartBiz Digital', logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=SmartBiz' }
])

const technologies = ref([
  { name: 'Vue.js', icon: '🟢' },
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Python', icon: '🐍' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Docker', icon: '🐳' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'TensorFlow', icon: '🧠' },
  { name: 'Kubernetes', icon: '⚙️' },
  { name: 'GraphQL', icon: '🔗' },
  { name: 'TypeScript', icon: '📘' }
])

const processSteps = ref([
  {
    title: 'Discovery & Analysis',
    description: 'We analyze your business needs, current infrastructure, and define clear objectives for your digital transformation.'
  },
  {
    title: 'Strategy & Planning',
    description: 'Our experts create a comprehensive roadmap with timelines, milestones, and resource allocation for optimal results.'
  },
  {
    title: 'Development & Implementation',
    description: 'We build and deploy your solutions using agile methodologies, ensuring quality and timely delivery.'
  },
  {
    title: 'Support & Optimization',
    description: 'Ongoing monitoring, maintenance, and continuous optimization to ensure peak performance and ROI.'
  }
])

const loadSettings = async () => {
  try {
    const settings = await settingsApi.get()
    showClients.value = settings.show_clients
    showTeam.value = settings.show_team
  } catch (error) {
    console.error('Error loading settings:', error)
    // Fallback to environment variables
    showClients.value = import.meta.env.VITE_SHOW_CLIENT_ENABLED === 'true'
    showTeam.value = import.meta.env.VITE_SHOW_TEAM_ENABLED === 'true'
  }
}

const loadData = async () => {
  try {
    console.log('📊 Loading data from API...')
    const [teamMembersData, clientsData] = await Promise.all([
      teamApi.getAll(),
      clientsApi.getAll()
    ])

    console.log('✅ Data loaded successfully:', {
      teamMembers: teamMembersData.length,
      clients: clientsData.length
    })

    teamMembers.value = teamMembersData
    clients.value = clientsData
  } catch (error) {
    console.error('❌ Error loading data:', error)
    console.log('🔄 Using fallback data...')

    // Provide fallback data if API fails
    teamMembers.value = [
      {
        id: 1,
        name: 'Andi Sutrisno',
        position: 'CEO & Founder',
        bio: 'Visionary leader with 10+ years in tech entrepreneurship.',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      }
    ]

    clients.value = [
      {
        id: 1,
        name: 'TechCorp Indonesia',
        description: 'Leading technology company in Southeast Asia',
        logo: 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=TechCorp'
      }
    ]
  }
}

onMounted(async () => {
  // First test the API connection
  console.log('🚀 Homepage mounted, testing API connection...')

  const healthCheck = await testApiConnection()
  if (!healthCheck.success) {
    console.error('❌ API health check failed, falling back to environment variables')
    showClients.value = import.meta.env.VITE_SHOW_CLIENT_ENABLED === 'true'
    showTeam.value = import.meta.env.VITE_SHOW_TEAM_ENABLED === 'true'
    return
  }

  const settingsCheck = await testSettingsApi()
  if (!settingsCheck.success) {
    console.error('❌ Settings API failed, falling back to environment variables')
    showClients.value = import.meta.env.VITE_SHOW_CLIENT_ENABLED === 'true'
    showTeam.value = import.meta.env.VITE_SHOW_TEAM_ENABLED === 'true'
    return
  }

  // If API is working, load data
  await loadSettings()
  await loadData()

  // Set up polling to sync with admin changes (every 30 seconds)
  const pollInterval = setInterval(async () => {
    await loadSettings()
    await loadData()
  }, 30000)

  // Cleanup interval when component unmounts
  onBeforeUnmount(() => {
    clearInterval(pollInterval)
  })
})
</script>
