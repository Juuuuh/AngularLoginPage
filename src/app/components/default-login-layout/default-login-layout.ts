import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-default-login-layout',
  templateUrl: './default-login-layout.html',
  styleUrls: ['./default-login-layout.scss'],
})
export class DefaultLoginLayout {
  @Input() title: string = '';
  @Input() primaryButtonText: string = '';
  @Input() secundaryButtonText: string = '';
}
