import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'footer-widget',
    standalone: true,
    imports: [RouterModule],
    template: `
        <footer class="bg-gray-950 border-t border-gray-800 py-12 px-6 lg:px-20">
            <div class="max-w-7xl mx-auto">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <!-- Brand -->
                    <div class="col-span-1 md:col-span-2">
                        <div class="flex items-center gap-3 mb-4">
                            <img src="images/opendeck_line_cropped.png" alt="OpenDeck" class="h-8" />
                            <span class="text-white font-bold text-xl">OpenDeck</span>
                        </div>
                        <p class="text-gray-400 mb-6 max-w-md">
                            Transform your learning journey with AI-powered flashcards. Study smarter, achieve more.
                        </p>
                        <div class="flex gap-4">
                            <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <i class="pi pi-twitter text-lg"></i>
                            </a>
                            <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <i class="pi pi-github text-lg"></i>
                            </a>
                            <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                                <i class="pi pi-linkedin text-lg"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Product -->
                    <div>
                        <h4 class="text-white font-semibold mb-4">Product</h4>
                        <ul class="space-y-3">
                            <li><a href="#features" class="text-gray-400 hover:text-green-400 transition-colors">Features</a></li>
                            <li><a href="#how-it-works" class="text-gray-400 hover:text-green-400 transition-colors">How It Works</a></li>
                            <li><a [routerLink]="['/auth/register']" class="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Pricing</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-green-400 transition-colors">API</a></li>
                        </ul>
                    </div>

                    <!-- Company -->
                    <div>
                        <h4 class="text-white font-semibold mb-4">Company</h4>
                        <ul class="space-y-3">
                            <li><a href="#" class="text-gray-400 hover:text-green-400 transition-colors">About</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-green-400 transition-colors">Blog</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-green-400 transition-colors">Careers</a></li>
                            <li><a href="#" class="text-gray-400 hover:text-green-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>

                <!-- Bottom Bar -->
                <div class="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p class="text-gray-400 text-sm">© 2024 OpenDeck. All rights reserved.</p>
                    <div class="flex gap-6">
                        <a href="#" class="text-gray-400 hover:text-green-400 text-sm transition-colors">Privacy Policy</a>
                        <a href="#" class="text-gray-400 hover:text-green-400 text-sm transition-colors">Terms of Service</a>
                        <a href="#" class="text-gray-400 hover:text-green-400 text-sm transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    `
})
export class FooterWidget {}
