import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'highlights-widget',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div id="how-it-works" class="py-20 px-6 lg:px-20 bg-gradient-to-b from-gray-900 to-gray-800">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <div class="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                        <span class="text-green-400 text-sm font-medium">HOW IT WORKS</span>
                    </div>
                    <h2 class="text-4xl lg:text-5xl font-bold text-white mb-4">Start Learning in Minutes</h2>
                    <p class="text-xl text-gray-400 max-w-2xl mx-auto">Three simple steps to transform your study experience</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    <!-- Step 1 -->
                    <div class="relative text-center">
                        <div class="flex justify-center mb-6">
                            <div class="relative">
                                <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-green-500/50">
                                    1
                                </div>
                                <div class="absolute -inset-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full opacity-20 blur-lg animate-pulse"></div>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-white mb-3">Upload Your Materials</h3>
                        <p class="text-gray-400 leading-relaxed">Drop your PDFs, documents, or notes. Our AI supports multiple formats and languages.</p>
                    </div>

                    <!-- Step 2 -->
                    <div class="relative text-center">
                        <div class="flex justify-center mb-6">
                            <div class="relative">
                                <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-green-500/50">
                                    2
                                </div>
                                <div class="absolute -inset-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full opacity-20 blur-lg animate-pulse" style="animation-delay: 0.5s"></div>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-white mb-3">AI Creates Your Deck</h3>
                        <p class="text-gray-400 leading-relaxed">Watch as intelligent algorithms extract key concepts and generate comprehensive flashcards.</p>
                    </div>

                    <!-- Step 3 -->
                    <div class="relative text-center">
                        <div class="flex justify-center mb-6">
                            <div class="relative">
                                <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-green-500/50">
                                    3
                                </div>
                                <div class="absolute -inset-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full opacity-20 blur-lg animate-pulse" style="animation-delay: 1s"></div>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-white mb-3">Study & Master</h3>
                        <p class="text-gray-400 leading-relaxed">Practice with smart study sessions that adapt to your learning pace and track your progress.</p>
                    </div>
                </div>

                <!-- CTA Section -->
                <div class="mt-16 text-center">
                    <div class="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-12 border border-gray-700/50">
                        <h3 class="text-3xl font-bold text-white mb-4">Ready to Supercharge Your Learning?</h3>
                        <p class="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">Join thousands of students achieving better results with OpenDeck</p>
                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                            <button class="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-xl hover:shadow-green-500/50 transition-all duration-300">
                                Start Free Trial
                            </button>
                            <button class="px-8 py-4 border-2 border-green-500 text-green-400 hover:bg-green-500/10 font-semibold rounded-xl transition-all duration-300">
                                Watch Demo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class HighlightsWidget {}
