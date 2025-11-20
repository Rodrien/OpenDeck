import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'hero-widget',
    imports: [ButtonModule, RippleModule, RouterModule],
    template: `
        <div id="hero" class="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 lg:py-32">
            <!-- Animated background elements -->
            <div class="absolute inset-0 overflow-hidden">
                <div class="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-green-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style="animation-delay: 2s"></div>
                <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse" style="animation-delay: 4s"></div>
            </div>

            <div class="relative mx-auto max-w-7xl px-6 lg:px-20">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <!-- Content -->
                    <div class="text-left">
                        <div class="inline-flex items-center px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-8">
                            <span class="text-green-400 text-sm font-medium">🎓 Study Smarter, Not Harder</span>
                        </div>
                        <h1 class="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            Master Your
                            <span class="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Learning Journey</span>
                        </h1>
                        <p class="text-xl text-gray-300 mb-8 leading-relaxed">
                            Transform your documents into powerful flashcards with AI. Study anywhere, track your progress, and achieve your learning goals with OpenDeck.
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <button
                                pButton
                                pRipple
                                [routerLink]="['/auth/register']"
                                label="Get Started Free"
                                icon="pi pi-arrow-right"
                                iconPos="right"
                                class="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 border-0 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-green-500/50 transition-all duration-300"
                            ></button>
                            <button
                                pButton
                                pRipple
                                [routerLink]="['/auth/login']"
                                label="Sign In"
                                [outlined]="true"
                                class="border-2 border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-4 text-lg font-semibold transition-all duration-300"
                            ></button>
                        </div>
                        <div class="mt-12 flex items-center gap-8 text-sm text-gray-400">
                            <div class="flex items-center gap-2">
                                <i class="pi pi-check-circle text-green-400"></i>
                                <span>No credit card required</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <i class="pi pi-check-circle text-green-400"></i>
                                <span>Free forever plan</span>
                            </div>
                        </div>
                    </div>

                    <!-- Visual -->
                    <div class="relative">
                        <div class="relative">
                            <!-- Glowing card effect -->
                            <div class="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                            <div class="relative bg-gray-800/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl">
                                <img src="images/opendeck_cards_cropped.png" alt="OpenDeck Flashcards" class="w-full h-auto rounded-2xl shadow-xl" />
                                <!-- Stats overlay -->
                                <div class="absolute -bottom-6 -right-6 bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-green-500/30 shadow-xl">
                                    <div class="flex items-center gap-4">
                                        <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                                            <i class="pi pi-chart-line text-white text-xl"></i>
                                        </div>
                                        <div>
                                            <div class="text-2xl font-bold text-white">98%</div>
                                            <div class="text-sm text-gray-400">Success Rate</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class HeroWidget {}
