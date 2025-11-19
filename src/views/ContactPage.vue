<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <div class="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Get in
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Touch
            </span>
          </h1>
          <p class="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Ready to transform your business with cutting-edge technology? Looking to join our team? 
            We'd love to hear from you and discuss how we can work together.
          </p>
        </div>
      </div>
    </div>

    <!-- Contact Options Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">How Can We Help You?</h2>
          <p class="text-xl text-gray-600">Choose the option that best describes your needs</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <!-- Business Inquiries -->
          <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200 hover:shadow-lg transition-shadow">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Business Solutions</h3>
              <p class="text-gray-600 mb-6">
                Looking for IT solutions, AI enablement, or data technology services for your business? 
                Let's discuss how we can help you achieve your goals.
              </p>
              <button 
                @click="contactType = 'business'"
                :class="contactType === 'business' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border-2 border-blue-600'"
                class="px-6 py-3 rounded-lg font-semibold transition-colors hover:bg-blue-700 hover:text-white"
              >
                I'm a Business Owner
              </button>
            </div>
          </div>

          <!-- Career Inquiries -->
          <div class="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 border border-purple-200 hover:shadow-lg transition-shadow">
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 002 2h2a2 2 0 002-2V4h-4zm-8 0V4h4v2H8z"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Career Opportunities</h3>
              <p class="text-gray-600 mb-6">
                Interested in joining our team? Whether you see an open position or want to submit your resume 
                for future opportunities, we'd love to connect.
              </p>
              <button 
                @click="contactType = 'career'"
                :class="contactType === 'career' ? 'bg-purple-600 text-white' : 'bg-white text-purple-600 border-2 border-purple-600'"
                class="px-6 py-3 rounded-lg font-semibold transition-colors hover:bg-purple-700 hover:text-white"
              >
                I'm Looking for a Job
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-2">
            <!-- Form -->
            <div class="p-8 lg:p-12">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">
                {{ contactType === 'business' ? 'Tell Us About Your Project' : 'Submit Your Application' }}
              </h3>
              
              <form @submit.prevent="submitForm" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      v-model="form.firstName"
                      type="text"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      v-model="form.lastName"
                      type="text"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div v-if="contactType === 'business'">
                  <label for="company" class="block text-sm font-medium text-gray-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    id="company"
                    v-model="form.company"
                    type="text"
                    :required="contactType === 'business'"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div v-if="contactType === 'business'">
                  <label for="projectType" class="block text-sm font-medium text-gray-700 mb-1">
                    Type of Project *
                  </label>
                  <select
                    id="projectType"
                    v-model="form.projectType"
                    :required="contactType === 'business'"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a project type</option>
                    <option value="ai-enablement">AI Enablement</option>
                    <option value="it-solutions">IT Solutions</option>
                    <option value="data-analytics">Data Analytics</option>
                    <option value="cloud-migration">Cloud Migration</option>
                    <option value="digital-transformation">Digital Transformation</option>
                    <option value="custom-development">Custom Development</option>
                    <option value="consultation">Technology Consultation</option>
                  </select>
                </div>

                <div v-if="contactType === 'career'">
                  <label for="position" class="block text-sm font-medium text-gray-700 mb-1">
                    Position of Interest
                  </label>
                  <input
                    id="position"
                    v-model="form.position"
                    type="text"
                    placeholder="e.g., Software Engineer, Data Scientist, or General Application"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div v-if="contactType === 'career'">
                  <label for="resume" class="block text-sm font-medium text-gray-700 mb-1">
                    Resume/CV
                  </label>
                  <input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p class="text-sm text-gray-500 mt-1">Please upload your resume in PDF, DOC, or DOCX format</p>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-1">
                    {{ contactType === 'business' ? 'Project Description *' : 'Cover Letter / Message' }}
                  </label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    rows="4"
                    :required="contactType === 'business'"
                    :placeholder="contactType === 'business' ? 'Tell us about your project requirements, timeline, and goals...' : 'Tell us why you\'re interested in joining KaryaLokal...'"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  ></textarea>
                </div>

                <div class="flex items-start">
                  <input
                    id="consent"
                    v-model="form.consent"
                    type="checkbox"
                    required
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                  />
                  <label for="consent" class="ml-3 text-sm text-gray-600">
                    I agree to KaryaLokal's privacy policy and consent to the processing of my personal data for the purpose of this inquiry. *
                  </label>
                </div>

                <button
                  type="submit"
                  :disabled="loading"
                  :class="contactType === 'business' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'"
                  class="w-full text-white py-3 px-6 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="loading" class="flex items-center justify-center">
                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                  <span v-else>
                    {{ contactType === 'business' ? 'Submit Project Inquiry' : 'Submit Application' }}
                  </span>
                </button>
              </form>
            </div>

            <!-- Contact Info -->
            <div class="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8 lg:p-12">
              <h3 class="text-2xl font-bold mb-8">Get in Touch</h3>
              
              <div class="space-y-6">
                <div class="flex items-start space-x-4">
                  <div class="w-6 h-6 mt-1">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold mb-1">Office Address</h4>
                    <p class="text-blue-100">
                      Jl. Sudirman No. 123<br>
                      Jakarta Pusat 10110<br>
                      Indonesia
                    </p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div class="w-6 h-6 mt-1">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold mb-1">Phone</h4>
                    <p class="text-blue-100">+62 21 123 4567</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div class="w-6 h-6 mt-1">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold mb-1">Email</h4>
                    <p class="text-blue-100">
                      Business: business@karyalokal.com<br>
                      Careers: careers@karyalokal.com
                    </p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div class="w-6 h-6 mt-1">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold mb-1">Business Hours</h4>
                    <p class="text-blue-100">
                      Monday - Friday: 9:00 AM - 6:00 PM<br>
                      Saturday: 9:00 AM - 1:00 PM<br>
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div class="mt-8 pt-8 border-t border-white/20">
                <h4 class="font-semibold mb-4">Follow Us</h4>
                <div class="flex space-x-4">
                  <a href="#" class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="#" class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
        <div class="mt-3 text-center">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h3 class="text-lg leading-6 font-medium text-gray-900 mt-4">Message Sent Successfully!</h3>
          <div class="mt-2 px-7 py-3">
            <p class="text-sm text-gray-500">
              Thank you for contacting us. We'll get back to you within 24 hours.
            </p>
          </div>
          <div class="items-center px-4 py-3">
            <button 
              @click="showSuccessModal = false"
              class="px-4 py-2 bg-green-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const contactType = ref('business')
const loading = ref(false)
const showSuccessModal = ref(false)

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  position: '',
  message: '',
  consent: false
})

const submitForm = async () => {
  loading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // In real app, this would submit to your backend
    console.log('Form submitted:', { ...form, type: contactType.value })
    
    // Reset form
    Object.keys(form).forEach(key => {
      if (typeof form[key] === 'boolean') {
        form[key] = false
      } else {
        form[key] = ''
      }
    })
    
    showSuccessModal.value = true
  } catch (error) {
    console.error('Error submitting form:', error)
    // Handle error (show error message, etc.)
  } finally {
    loading.value = false
  }
}
</script>
