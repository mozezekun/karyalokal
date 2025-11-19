<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">
            Tech Insights & Innovation
          </h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends in IT solutions, AI enablement, and data technology
          </p>
        </div>
      </div>
    </div>

    <!-- Blog Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
          <!-- Featured Post -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Featured post" 
              class="w-full h-64 object-cover"
            />
            <div class="p-6">
              <div class="flex items-center text-sm text-gray-500 mb-2">
                <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium mr-2">Featured</span>
                <time>December 15, 2024</time>
              </div>
              <h2 class="text-2xl font-bold text-gray-900 mb-3">
                The Future of AI in Indonesian Business: Opportunities and Challenges
              </h2>
              <p class="text-gray-600 mb-4">
                Explore how artificial intelligence is reshaping the Indonesian business landscape and what opportunities 
                lie ahead for forward-thinking companies.
              </p>
              <a href="#" class="text-blue-600 hover:text-blue-700 font-medium">Read more →</a>
            </div>
          </div>

          <!-- Blog Posts Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article v-for="post in blogPosts" :key="post.id" class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img :src="post.image" :alt="post.title" class="w-full h-48 object-cover" />
              <div class="p-6">
                <div class="flex items-center text-sm text-gray-500 mb-2">
                  <span :class="`bg-${post.category.color}-100 text-${post.category.color}-800 px-2 py-1 rounded-full text-xs font-medium mr-2`">
                    {{ post.category.name }}
                  </span>
                  <time>{{ formatDate(post.date) }}</time>
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ post.title }}</h3>
                <p class="text-gray-600 text-sm mb-3">{{ post.excerpt }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-500">{{ post.readTime }} min read</span>
                  <a href="#" class="text-blue-600 hover:text-blue-700 text-sm font-medium">Read more</a>
                </div>
              </div>
            </article>
          </div>

          <!-- Pagination -->
          <div class="flex justify-center mt-12">
            <nav class="flex space-x-2">
              <button class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Previous
              </button>
              <button class="px-3 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded-md">
                1
              </button>
              <button class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                2
              </button>
              <button class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                3
              </button>
              <button class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Next
              </button>
            </nav>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-8">
          <!-- Search -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Search Posts</h3>
            <div class="relative">
              <input 
                type="text" 
                placeholder="Search articles..." 
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <svg class="absolute right-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>

          <!-- Categories -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
            <ul class="space-y-2">
              <li><a href="#" class="text-gray-600 hover:text-blue-600 text-sm">AI & Machine Learning (12)</a></li>
              <li><a href="#" class="text-gray-600 hover:text-blue-600 text-sm">Cloud Computing (8)</a></li>
              <li><a href="#" class="text-gray-600 hover:text-blue-600 text-sm">Data Analytics (15)</a></li>
              <li><a href="#" class="text-gray-600 hover:text-blue-600 text-sm">Digital Transformation (6)</a></li>
              <li><a href="#" class="text-gray-600 hover:text-blue-600 text-sm">Cybersecurity (9)</a></li>
            </ul>
          </div>

          <!-- Recent Posts -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3>
            <div class="space-y-4">
              <div class="flex space-x-3">
                <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="" class="w-16 h-16 rounded object-cover" />
                <div>
                  <h4 class="text-sm font-medium text-gray-900 mb-1">
                    Cloud Migration Best Practices for SMEs
                  </h4>
                  <p class="text-xs text-gray-500">Dec 10, 2024</p>
                </div>
              </div>
              <div class="flex space-x-3">
                <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="" class="w-16 h-16 rounded object-cover" />
                <div>
                  <h4 class="text-sm font-medium text-gray-900 mb-1">
                    Data Security in the Digital Age
                  </h4>
                  <p class="text-xs text-gray-500">Dec 8, 2024</p>
                </div>
              </div>
              <div class="flex space-x-3">
                <img src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="" class="w-16 h-16 rounded object-cover" />
                <div>
                  <h4 class="text-sm font-medium text-gray-900 mb-1">
                    Building Scalable Applications
                  </h4>
                  <p class="text-xs text-gray-500">Dec 5, 2024</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Newsletter -->
          <div class="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-md p-6 text-white">
            <h3 class="text-lg font-semibold mb-2">Stay Updated</h3>
            <p class="text-blue-100 text-sm mb-4">
              Get the latest tech insights delivered to your inbox.
            </p>
            <div class="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                class="w-full px-3 py-2 text-gray-900 rounded-md focus:ring-2 focus:ring-white"
              />
              <button class="w-full bg-white text-blue-600 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const blogPosts = ref([
  {
    id: 1,
    title: 'Implementing AI Chatbots for Better Customer Service',
    excerpt: 'Learn how AI-powered chatbots can revolutionize your customer support experience.',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: { name: 'AI', color: 'purple' },
    date: '2024-12-12',
    readTime: 5
  },
  {
    id: 2,
    title: 'Cloud Infrastructure: Scaling Your Business Operations',
    excerpt: 'Discover the benefits of cloud migration and how to choose the right strategy for your business.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: { name: 'Cloud', color: 'blue' },
    date: '2024-12-10',
    readTime: 7
  },
  {
    id: 3,
    title: 'Data Analytics: Turning Information into Actionable Insights',
    excerpt: 'Transform your business data into powerful insights that drive strategic decisions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: { name: 'Data', color: 'green' },
    date: '2024-12-08',
    readTime: 6
  },
  {
    id: 4,
    title: 'Cybersecurity Essentials for Modern Businesses',
    excerpt: 'Protect your digital assets with comprehensive cybersecurity strategies and best practices.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: { name: 'Security', color: 'red' },
    date: '2024-12-05',
    readTime: 8
  }
])

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}
</script>
