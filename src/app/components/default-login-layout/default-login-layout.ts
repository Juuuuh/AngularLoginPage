import { Component, EventEmitter, Input, Output } from '@angular/core';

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
  @Input() disabledPrimaryBtn: boolean = true;

  @Output("submit") onSubmit = new EventEmitter();
  @Output("navigate") onNavigate = new EventEmitter();


  submit(){
    this.onSubmit.emit()
  }

  navigate(){
    this.onNavigate.emit()
  }
}
