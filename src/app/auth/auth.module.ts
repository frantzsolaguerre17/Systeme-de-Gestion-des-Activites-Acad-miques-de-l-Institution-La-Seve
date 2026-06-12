import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgZorroAntdModule, NzFormModule, NzInputModule} from 'ng-zorro-antd';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AuthRoutingModule,
    FormsModule,
    NzFormModule,
    NzInputModule,
    NgZorroAntdModule,
    ReactiveFormsModule
  ]
})
export class AuthModule { }
