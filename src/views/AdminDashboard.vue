<template>
  <div class="min-h-[calc(100vh-64px)] bg-gray-50">
    <!-- Admin Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p class="text-gray-600">Manage your content and team</p>
          </div>
          <button 
            @click="logout"
            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-2 bg-blue-100 rounded-lg">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Blog Posts</p>
              <p class="text-2xl font-semibold text-gray-900">{{ blogPosts.length }}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-2 bg-green-100 rounded-lg">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Clients</p>
              <p class="text-2xl font-semibold text-gray-900">{{ clients.length }}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-2 bg-purple-100 rounded-lg">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 002 2h2a2 2 0 002-2V4h-4zm-8 0V4h4v2H8z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Career Positions</p>
              <p class="text-2xl font-semibold text-gray-900">{{ careers.length }}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-2 bg-orange-100 rounded-lg">
              <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Team Members</p>
              <p class="text-2xl font-semibold text-gray-900">{{ teamMembers.length }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="mb-8">
        <div class="border-b border-gray-200">
          <nav class="-mb-px flex space-x-8">
            <button
              @click="activeTab = 'blogs'"
              :class="activeTab === 'blogs' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'"
              class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
            >
              Blog Management
            </button>
            <button
              @click="activeTab = 'clients'"
              :class="activeTab === 'clients' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'"
              class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
            >
              Client Management
            </button>
            <button
              @click="activeTab = 'careers'"
              :class="activeTab === 'careers' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'"
              class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
            >
              Career Management
            </button>
            <button
              @click="activeTab = 'team'"
              :class="activeTab === 'team' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'"
              class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
            >
              Team Management
            </button>
            <button
              @click="activeTab = 'settings'"
              :class="activeTab === 'settings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'"
              class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
            >
              Settings
            </button>
          </nav>
        </div>
      </div>

      <!-- Blog Management Tab -->
      <div v-if="activeTab === 'blogs'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Blog Posts</h2>
          <button 
            @click="showBlogForm = true; editingBlog = null; resetBlogForm()"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add New Post
          </button>
        </div>

        <!-- Blog Posts Table -->
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="blog in blogPosts" :key="blog.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ blog.title }}</div>
                  <div class="text-sm text-gray-500">{{ blog.excerpt.substring(0, 60) }}...</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {{ blog.category }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(blog.date) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="blog.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'" 
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ blog.published ? 'Published' : 'Draft' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button @click="editBlog(blog)" class="text-blue-600 hover:text-blue-900">Edit</button>
                  <button @click="deleteBlog(blog.id)" class="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Client Management Tab -->
      <div v-if="activeTab === 'clients'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Clients</h2>
          <button 
            @click="showClientForm = true; editingClient = null; resetClientForm()"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add New Client
          </button>
        </div>

        <!-- Clients Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="client in clients" :key="client.id" class="bg-white rounded-lg shadow p-6">
            <img :src="client.logo" :alt="client.name" class="h-16 w-auto mx-auto mb-4" />
            <h3 class="text-lg font-semibold text-gray-900 text-center mb-2">{{ client.name }}</h3>
            <p class="text-gray-600 text-sm text-center mb-4">{{ client.description }}</p>
            <div class="flex justify-center space-x-2">
              <button @click="editClient(client)" class="text-blue-600 hover:text-blue-900 text-sm">Edit</button>
              <button @click="deleteClient(client.id)" class="text-red-600 hover:text-red-900 text-sm">Delete</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Careers Management Tab -->
      <div v-if="activeTab === 'careers'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Career Positions</h2>
          <button
            @click="showCareerForm = true; editingCareer = null; resetCareerForm()"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add New Position
          </button>
        </div>

        <!-- Careers Table -->
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="career in careers" :key="career.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ career.title }}</div>
                  <div class="text-sm text-gray-500">{{ career.experience }} experience</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="`bg-${career.categoryColor}-100 text-${career.categoryColor}-800`" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ career.category }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ career.location }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ career.type }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="career.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ career.active ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button @click="editCareer(career)" class="text-blue-600 hover:text-blue-900">Edit</button>
                  <button @click="deleteCareer(career.id)" class="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Team Management Tab -->
      <div v-if="activeTab === 'team'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Team Members</h2>
          <button 
            @click="showTeamForm = true; editingTeamMember = null; resetTeamForm()"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add New Member
          </button>
        </div>

        <!-- Team Members Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="member in teamMembers" :key="member.id" class="bg-white rounded-lg shadow p-6 text-center">
            <img :src="member.photo" :alt="member.name" class="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
            <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ member.name }}</h3>
            <p class="text-blue-600 font-medium mb-2">{{ member.position }}</p>
            <p class="text-gray-600 text-sm mb-4">{{ member.bio }}</p>
            <div class="flex justify-center space-x-2">
              <button @click="editTeamMember(member)" class="text-blue-600 hover:text-blue-900 text-sm">Edit</button>
              <button @click="deleteTeamMember(member.id)" class="text-red-600 hover:text-red-900 text-sm">Delete</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Settings Tab -->
      <div v-if="activeTab === 'settings'" class="space-y-6">
        <h2 class="text-xl font-semibold text-gray-900">Settings</h2>
        
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Display Settings</h3>
          <div class="space-y-4">
            <div class="flex items-center">
              <input 
                id="show-clients" 
                v-model="showClientsStatus" 
                type="checkbox" 
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label for="show-clients" class="ml-2 block text-sm text-gray-900">
                Show clients on homepage
              </label>
            </div>
            <p class="text-sm text-gray-500">
              Toggle whether client logos are displayed on the homepage.
            </p>
            
            <div class="flex items-center">
              <input 
                id="show-team" 
                v-model="showTeamStatus" 
                type="checkbox" 
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label for="show-team" class="ml-2 block text-sm text-gray-900">
                Show team section on homepage
              </label>
            </div>
            <p class="text-sm text-gray-500">
              Toggle whether the leadership team section is displayed on the homepage.
            </p>

            <div class="flex items-center">
              <input 
                id="show-team-about" 
                v-model="showTeamAboutStatus" 
                type="checkbox" 
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label for="show-team-about" class="ml-2 block text-sm text-gray-900">
                Show team section on about page
              </label>
            </div>
            <p class="text-sm text-gray-500">
              Toggle whether the leadership team section is displayed on the about page.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Blog Form Modal -->
    <div v-if="showBlogForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingBlog ? 'Edit Blog Post' : 'Add New Blog Post' }}
          </h3>
          <form @submit.prevent="saveBlog" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Title</label>
              <input v-model="blogForm.title" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Category</label>
              <select v-model="blogForm.category" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
                <option value="">Select Category</option>
                <option value="AI">AI & Machine Learning</option>
                <option value="Cloud">Cloud Computing</option>
                <option value="Data">Data Analytics</option>
                <option value="Security">Cybersecurity</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Excerpt</label>
              <textarea v-model="blogForm.excerpt" rows="3" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Content</label>
              <textarea v-model="blogForm.content" rows="6" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Image URL</label>
              <input v-model="blogForm.image" type="url" class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div class="flex items-center">
              <input v-model="blogForm.published" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label class="ml-2 block text-sm text-gray-900">Published</label>
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showBlogForm = false" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                Cancel
              </button>
              <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                {{ editingBlog ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Career Form Modal -->
    <div v-if="showCareerForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingCareer ? 'Edit Career Position' : 'Add New Career Position' }}
          </h3>
          <form @submit.prevent="saveCareer" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Position Title</label>
                <input v-model="careerForm.title" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Department</label>
                <select v-model="careerForm.category" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Data">Data</option>
                  <option value="Product">Product</option>
                  <option value="Design">Design</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Location</label>
                <input v-model="careerForm.location" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Employment Type</label>
                <select v-model="careerForm.type" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
                  <option value="">Select Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Experience Required</label>
              <input v-model="careerForm.experience" type="text" required placeholder="e.g., 2-4 years" class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Job Description</label>
              <textarea v-model="careerForm.description" rows="4" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Required Skills (comma-separated)</label>
              <input v-model="careerForm.skillsText" type="text" placeholder="React, Node.js, TypeScript, PostgreSQL" class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div class="flex items-center">
              <input v-model="careerForm.active" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label class="ml-2 block text-sm text-gray-900">Position is active and accepting applications</label>
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showCareerForm = false" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                Cancel
              </button>
              <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                {{ editingCareer ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Client Form Modal -->
    <div v-if="showClientForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingClient ? 'Edit Client' : 'Add New Client' }}
          </h3>
          <form @submit.prevent="saveClient" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Client Name</label>
              <input v-model="clientForm.name" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Description</label>
              <textarea v-model="clientForm.description" rows="3" class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Logo URL</label>
              <input v-model="clientForm.logo" type="url" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showClientForm = false" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                Cancel
              </button>
              <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                {{ editingClient ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Team Form Modal -->
    <div v-if="showTeamForm" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingTeamMember ? 'Edit Team Member' : 'Add New Team Member' }}
          </h3>
          <form @submit.prevent="saveTeamMember" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Full Name</label>
              <input v-model="teamForm.name" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Position</label>
              <input v-model="teamForm.position" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Bio</label>
              <textarea v-model="teamForm.bio" rows="3" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Photo URL</label>
              <input v-model="teamForm.photo" type="url" required class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showTeamForm = false" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                Cancel
              </button>
              <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                {{ editingTeamMember ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { teamApi, clientsApi, blogsApi, careersApi, settingsApi } from '../services/api'

const router = useRouter()
const activeTab = ref('blogs')
const showBlogForm = ref(false)
const showClientForm = ref(false)
const showCareerForm = ref(false)
const showTeamForm = ref(false)
const editingBlog = ref(null)
const editingClient = ref(null)
const editingCareer = ref(null)
const editingTeamMember = ref(null)
const showClientsStatus = ref(true)
const showTeamStatus = ref(true)
const showTeamAboutStatus = ref(true)

// Sample data (in real app, this would come from API)
const blogPosts = ref([
  {
    id: 1,
    title: 'The Future of AI in Indonesian Business',
    excerpt: 'Explore how artificial intelligence is reshaping the business landscape.',
    content: 'Full content here...',
    category: 'AI',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-12-15',
    published: true
  },
  {
    id: 2,
    title: 'Cloud Migration Best Practices',
    excerpt: 'Essential strategies for successful cloud transformation.',
    content: 'Full content here...',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-12-10',
    published: false
  }
])

const clients = ref([
  {
    id: 1,
    name: 'TechCorp Indonesia',
    description: 'Leading technology company in Southeast Asia',
    logo: 'https://via.placeholder.com/120x60/3b82f6/ffffff?text=TechCorp'
  },
  {
    id: 2,
    name: 'DataFlow Solutions',
    description: 'Innovative data analytics platform provider',
    logo: 'https://via.placeholder.com/120x60/10b981/ffffff?text=DataFlow'
  },
  {
    id: 3,
    name: 'CloudFirst Digital',
    description: 'Cloud-first software development company',
    logo: 'https://via.placeholder.com/120x60/8b5cf6/ffffff?text=CloudFirst'
  }
])

const careers = ref([
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    location: 'Jakarta, Indonesia',
    type: 'Full-time',
    experience: '3-5 years',
    category: 'Engineering',
    categoryColor: 'blue',
    description: 'Join our engineering team to build scalable web applications using modern technologies.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    active: true
  },
  {
    id: 2,
    title: 'AI/ML Engineer',
    location: 'Jakarta, Indonesia',
    type: 'Full-time',
    experience: '2-4 years',
    category: 'AI/ML',
    categoryColor: 'purple',
    description: 'Develop and deploy machine learning models to solve real-world business problems.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Docker'],
    active: true
  },
  {
    id: 3,
    title: 'Product Manager',
    location: 'Jakarta, Indonesia',
    type: 'Full-time',
    experience: '3-5 years',
    category: 'Product',
    categoryColor: 'orange',
    description: 'Lead product strategy and roadmap for our technology solutions.',
    skills: ['Product Strategy', 'Agile', 'User Research', 'Analytics'],
    active: false
  }
])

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

const blogForm = reactive({
  title: '',
  excerpt: '',
  content: '',
  category: '',
  image: '',
  published: false
})

const clientForm = reactive({
  name: '',
  description: '',
  logo: ''
})

const careerForm = reactive({
  title: '',
  location: '',
  type: '',
  experience: '',
  category: '',
  categoryColor: 'blue',
  description: '',
  skillsText: '',
  skills: [],
  active: true
})

const teamForm = reactive({
  name: '',
  position: '',
  bio: '',
  photo: ''
})

const logout = () => {
  localStorage.removeItem('admin_authenticated')
  localStorage.removeItem('admin_token')
  localStorage.removeItem('admin_user')
  router.push('/admin')
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const resetBlogForm = () => {
  Object.assign(blogForm, {
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image: '',
    published: false
  })
}

const resetClientForm = () => {
  Object.assign(clientForm, {
    name: '',
    description: '',
    logo: ''
  })
}

const resetCareerForm = () => {
  Object.assign(careerForm, {
    title: '',
    location: '',
    type: '',
    experience: '',
    category: '',
    categoryColor: 'blue',
    description: '',
    skillsText: '',
    skills: [],
    active: true
  })
}

const resetTeamForm = () => {
  Object.assign(teamForm, {
    name: '',
    position: '',
    bio: '',
    photo: ''
  })
}

const editBlog = (blog: any) => {
  editingBlog.value = blog
  Object.assign(blogForm, blog)
  showBlogForm.value = true
}

const saveBlog = async () => {
  try {
    if (editingBlog.value) {
      // Update existing blog
      const updated = await blogsApi.update(editingBlog.value.id, blogForm)
      const index = blogPosts.value.findIndex(b => b.id === editingBlog.value.id)
      if (index !== -1) {
        blogPosts.value[index] = updated
      }
    } else {
      // Add new blog
      const newBlog = await blogsApi.create(blogForm)
      blogPosts.value.unshift(newBlog)
    }

    showBlogForm.value = false
    resetBlogForm()
  } catch (error) {
    console.error('Error saving blog:', error)
    alert('Error saving blog post. Please try again.')
  }
}

const deleteBlog = async (id: number) => {
  if (confirm('Are you sure you want to delete this blog post?')) {
    try {
      await blogsApi.delete(id)
      blogPosts.value = blogPosts.value.filter(blog => blog.id !== id)
    } catch (error) {
      console.error('Error deleting blog:', error)
      alert('Error deleting blog post. Please try again.')
    }
  }
}

const editClient = (client: any) => {
  editingClient.value = client
  Object.assign(clientForm, client)
  showClientForm.value = true
}

const saveClient = async () => {
  try {
    if (editingClient.value) {
      // Update existing client
      const updated = await clientsApi.update(editingClient.value.id, clientForm)
      const index = clients.value.findIndex(c => c.id === editingClient.value.id)
      if (index !== -1) {
        clients.value[index] = updated
      }
    } else {
      // Add new client
      const newClient = await clientsApi.create(clientForm)
      clients.value.push(newClient)
    }

    showClientForm.value = false
    resetClientForm()
  } catch (error) {
    console.error('Error saving client:', error)
    alert('Error saving client. Please try again.')
  }
}

const deleteClient = async (id: number) => {
  if (confirm('Are you sure you want to delete this client?')) {
    try {
      await clientsApi.delete(id)
      clients.value = clients.value.filter(client => client.id !== id)
    } catch (error) {
      console.error('Error deleting client:', error)
      alert('Error deleting client. Please try again.')
    }
  }
}

const editCareer = (career: any) => {
  editingCareer.value = career
  Object.assign(careerForm, {
    ...career,
    skillsText: career.skills.join(', ')
  })
  showCareerForm.value = true
}

const saveCareer = async () => {
  try {
    // Convert skills text to array
    careerForm.skills = careerForm.skillsText.split(',').map(skill => skill.trim()).filter(skill => skill)

    // Set category color based on category
    const categoryColors = {
      'Engineering': 'blue',
      'AI/ML': 'purple',
      'Data': 'green',
      'Product': 'orange',
      'Design': 'pink',
      'Sales': 'indigo',
      'Marketing': 'red',
      'Operations': 'yellow'
    }
    careerForm.categoryColor = categoryColors[careerForm.category] || 'blue'

    if (editingCareer.value) {
      // Update existing career
      const updated = await careersApi.update(editingCareer.value.id, careerForm)
      const index = careers.value.findIndex(c => c.id === editingCareer.value.id)
      if (index !== -1) {
        careers.value[index] = updated
      }
    } else {
      // Add new career
      const newCareer = await careersApi.create(careerForm)
      careers.value.unshift(newCareer)
    }

    showCareerForm.value = false
    resetCareerForm()
  } catch (error) {
    console.error('Error saving career:', error)
    alert('Error saving career position. Please try again.')
  }
}

const deleteCareer = async (id: number) => {
  if (confirm('Are you sure you want to delete this career position?')) {
    try {
      await careersApi.delete(id)
      careers.value = careers.value.filter(career => career.id !== id)
    } catch (error) {
      console.error('Error deleting career:', error)
      alert('Error deleting career position. Please try again.')
    }
  }
}

const editTeamMember = (member: any) => {
  editingTeamMember.value = member
  Object.assign(teamForm, member)
  showTeamForm.value = true
}

const saveTeamMember = async () => {
  try {
    if (editingTeamMember.value) {
      // Update existing team member
      const updated = await teamApi.update(editingTeamMember.value.id, teamForm)
      const index = teamMembers.value.findIndex(m => m.id === editingTeamMember.value.id)
      if (index !== -1) {
        teamMembers.value[index] = updated
      }
    } else {
      // Add new team member
      const newMember = await teamApi.create(teamForm)
      teamMembers.value.push(newMember)
    }

    showTeamForm.value = false
    resetTeamForm()
  } catch (error) {
    console.error('Error saving team member:', error)
    alert('Error saving team member. Please try again.')
  }
}

const deleteTeamMember = async (id: number) => {
  if (confirm('Are you sure you want to delete this team member?')) {
    try {
      await teamApi.delete(id)
      teamMembers.value = teamMembers.value.filter(member => member.id !== id)
    } catch (error) {
      console.error('Error deleting team member:', error)
      alert('Error deleting team member. Please try again.')
    }
  }
}

onMounted(async () => {
  try {
    // Load settings from API
    const settings = await settingsApi.get()
    showClientsStatus.value = settings.show_clients
    showTeamStatus.value = settings.show_team
    showTeamAboutStatus.value = settings.show_team_about

    // Load all data from API
    const [teamMembersData, clientsData, blogsData, careersData] = await Promise.all([
      teamApi.getAll(),
      clientsApi.getAll(),
      blogsApi.getAll(),
      careersApi.getAll()
    ])

    teamMembers.value = teamMembersData
    clients.value = clientsData
    blogPosts.value = blogsData
    careers.value = careersData

  } catch (error) {
    console.error('Error loading admin data:', error)
    // Fallback to environment variables if API fails
    showClientsStatus.value = import.meta.env.VITE_SHOW_CLIENT_ENABLED === 'true'
    showTeamStatus.value = import.meta.env.VITE_SHOW_TEAM_ENABLED === 'true'
  }
})

// Watch for changes in settings to save to localStorage
import { watch } from 'vue'
watch(showClientsStatus, async (newValue) => {
  try {
    await settingsApi.update({ show_clients: newValue })
  } catch (error) {
    console.error('Error updating client settings:', error)
  }
})

watch(showTeamStatus, async (newValue) => {
  try {
    await settingsApi.update({ show_team: newValue })
  } catch (error) {
    console.error('Error updating team settings:', error)
  }
})

watch(showTeamAboutStatus, async (newValue) => {
  try {
    await settingsApi.update({ show_team_about: newValue })
  } catch (error) {
    console.error('Error updating team settings:', error)
  }
})
</script>
