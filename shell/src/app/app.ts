import { CommonModule } from '@angular/common';
import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('shell');
  @ViewChild('iframecontainer') iframecontainer!: ElementRef;
  onSubmit(contactForm: NgForm) {
        // Your form submission logic here
        console.log('Form Submitted!', contactForm.value);
        this.iframecontainer.nativeElement.contentWindow.postMessage(JSON.stringify(contactForm.value), '*');
        contactForm.reset();
    }
}
