import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'features-widget',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div id="features" class="py-20 px-6 lg:px-20 bg-gray-900">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <div class="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                        <span class="text-green-400 text-sm font-medium">POWERFUL FEATURES</span>
                    </div>
                    <h2 class="text-4xl lg:text-5xl font-bold text-white mb-4">Everything You Need to Excel</h2>
                    <p class="text-xl text-gray-400 max-w-2xl mx-auto">Powerful tools designed to make learning effective and enjoyable</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Feature 1: AI-Powered -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-sparkles text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">AI-Powered Generation</h3>
                            <p class="text-gray-400 leading-relaxed">Upload your documents and let our AI automatically create comprehensive flashcards tailored to your content.</p>
                        </div>
                    </div>

                    <!-- Feature 2: Smart Learning -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-brain text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Smart Study Sessions</h3>
                            <p class="text-gray-400 leading-relaxed">Adaptive learning algorithms that focus on cards you need to review most, maximizing retention.</p>
                        </div>
                    </div>

                    <!-- Feature 3: Progress Tracking -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-chart-line text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Progress Analytics</h3>
                            <p class="text-gray-400 leading-relaxed">Detailed insights and statistics to track your learning journey and celebrate your achievements.</p>
                        </div>
                    </div>

                    <!-- Feature 4: Multi-Device -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-mobile text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Study Anywhere</h3>
                            <p class="text-gray-400 leading-relaxed">Seamlessly sync across all your devices. Study on desktop, tablet, or mobile whenever inspiration strikes.</p>
                        </div>
                    </div>

                    <!-- Feature 5: Organized Decks -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-folder text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Organized Learning</h3>
                            <p class="text-gray-400 leading-relaxed">Create unlimited decks and topics to organize your study materials exactly the way you want.</p>
                        </div>
                    </div>

                    <!-- Feature 6: Collaboration -->
                    <div class="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <i class="pi pi-users text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">Share & Collaborate</h3>
                            <p class="text-gray-400 leading-relaxed">Share your decks with classmates and friends. Learn together and achieve more as a team.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class FeaturesWidget {}
