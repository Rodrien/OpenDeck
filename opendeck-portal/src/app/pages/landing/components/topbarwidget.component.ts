import { Component } from '@angular/core';
import { StyleClassModule } from 'primeng/styleclass';
import { Router, RouterModule } from '@angular/router';
import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'topbar-widget',
    imports: [RouterModule, StyleClassModule, ButtonModule, RippleModule],
    template: `
        <nav class="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
            <div class="max-w-7xl mx-auto px-6 lg:px-20 py-4">
                <div class="flex items-center justify-between">
                    <!-- Logo -->
                    <a class="flex items-center gap-3" href="/">
                        <img src="images/opendeck_line_cropped.png" alt="OpenDeck" class="h-10" />
                        <span class="text-white font-bold text-2xl">OpenDeck</span>
                    </a>

                    <!-- Mobile menu button -->
                    <button
                        pButton
                        [text]="true"
                        severity="secondary"
                        [rounded]="true"
                        pRipple
                        class="lg:hidden"
                        pStyleClass="@next"
                        enterFromClass="hidden"
                        leaveToClass="hidden"
                        [hideOnOutsideClick]="true"
                    >
                        <i class="pi pi-bars text-2xl text-white"></i>
                    </button>

                    <!-- Desktop Navigation -->
                    <div class="items-center grow justify-between hidden lg:flex">
                        <ul class="list-none p-0 m-0 flex items-center gap-8 ml-12">
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'home' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg transition-colors cursor-pointer">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'features' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg transition-colors cursor-pointer">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'how-it-works' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg transition-colors cursor-pointer">
                                    How It Works
                                </a>
                            </li>
                        </ul>
                        <div class="flex gap-3">
                            <button
                                pButton
                                pRipple
                                label="Sign In"
                                [routerLink]="['/auth/login']"
                                [text]="true"
                                class="text-gray-300 hover:text-white"
                            ></button>
                            <button
                                pButton
                                pRipple
                                label="Get Started"
                                [routerLink]="['/auth/register']"
                                class="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 border-0 font-semibold"
                            ></button>
                        </div>
                    </div>

                    <!-- Mobile Navigation -->
                    <div class="hidden absolute top-full left-0 w-full bg-gray-900 border-b border-gray-800 lg:hidden">
                        <ul class="list-none p-6 m-0 flex flex-col gap-4">
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'home' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg block py-2">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'features' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg block py-2">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a (click)="router.navigate(['/landing'], { fragment: 'how-it-works' })" pRipple class="text-gray-300 hover:text-green-400 font-medium text-lg block py-2">
                                    How It Works
                                </a>
                            </li>
                            <li class="pt-4 border-t border-gray-800 flex flex-col gap-2">
                                <button pButton pRipple label="Sign In" [routerLink]="['/auth/login']" [text]="true" class="w-full text-gray-300"></button>
                                <button pButton pRipple label="Get Started" [routerLink]="['/auth/register']" class="w-full bg-gradient-to-r from-green-500 to-emerald-600 border-0"></button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    `
})
export class TopbarWidget {
    constructor(public router: Router) {}
}
